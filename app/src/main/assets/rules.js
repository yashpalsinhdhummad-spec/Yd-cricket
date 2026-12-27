/* cricket rules: strike, chosen batters and bowlers, wide, no-ball, free hit, run out, stumping,
   leg bye, DRS, powerplay, super over; and a different build and face for every player */
(()=>{
const bats=m=>userBat(m)?m.me:m.them,fields=m=>userBat(m)?m.them:m.me;
/* who is at the crease: indexes into the batting list */
function crease(m){if(!m.sq||m.sq.inn!=m.inn)m.sq={inn:m.inn,s:0,n:1,gone:[],open:false,over:-1,bowler:null,used:{},rev:{me:2,them:2}};return m.sq}
batter=function(){const m=S.m,c=crease(m);return bats(m)[c.s]||bats(m)[0]};
window.partner=function(){const m=S.m,c=crease(m);return bats(m)[c.n]};
const swapEnds=c=>{[c.s,c.n]=[c.n,c.s]};
const free=c=>[...Array(11).keys()].filter(i=>i!==c.s&&i!==c.n&&!c.gone.includes(i));
const baseBowler=bowler;
bowler=function(){const m=S.m,c=crease(m);return c.bowler&&!userBat(m)?c.bowler:baseBowler()};
/* ---- a small chooser over the ground ---- */
const css=document.createElement("style");
css.textContent=`#ask{position:absolute;left:18%;right:18%;top:14%;bottom:8%;z-index:4;overflow:auto;background:#07102af5;border:2px solid #ffd24a;border-radius:3cqh;padding:2cqh}
#ask[hidden]{display:none}#ask h2{font:900 5.4cqh system-ui;color:#ffd24a}#ask p{font:600 3.8cqh system-ui;white-space:pre-line}
#ask div{display:grid;grid-template-columns:1fr 1fr;gap:1.4cqh}#ask button{font-size:3.6cqh;padding:2.4cqh 4px}`;
document.head.append(css);
const box=document.createElement("div");box.id="ask";box.hidden=true;main.append(box);
function ask(title,note,list){box.innerHTML="";box.hidden=false;const h=document.createElement("h2"),p=document.createElement("p"),d=document.createElement("div");h.textContent=title;p.textContent=note;box.append(h,p,d);
window.pending=list.map(([t,f])=>{const b=document.createElement("button"),go=()=>{box.hidden=true;window.pending=null;f()};b.type="button";b.textContent=t;b.onclick=go;d.append(b);return go})}
const hide=()=>{box.hidden=true;window.pending=null};
const baseHome=home;home=function(){hide();baseHome()};
/* ---- batters chosen by hand ---- */
const baseBatUI=batUI;
batUI=function(){const m=S.m,c=crease(m),list=bats(m);
const need=(title,taken,then)=>{ui.innerHTML="";ask(title,"Batsman pasand karo",[...Array(11).keys()].filter(i=>!c.gone.includes(i)&&!taken.includes(i)).map(i=>[list[i].n,()=>then(i)]))};
if(!c.open)return need("Striker",[],s=>{c.s=s;need("Non-striker",[s],n=>{c.n=n;c.open=true;batUI()})});
if(c.fresh){const end=c.fresh;return need("Navo batsman",[end=="s"?c.n:c.s],i=>{c[end]=i;c.fresh=null;batUI()})}
baseBatUI()};
/* ---- bowler chosen by hand at the start of each over ---- */
const limit=m=>Math.max(1,Math.ceil(m.o/5));
const baseBowlUI=bowlUI;
bowlUI=function(){const m=S.m,c=crease(m),over=Math.floor(m.b/6);if(c.over===over)return baseBowlUI();
let list=fields(m).filter(p=>p.r!="Bat");let can=list.filter(p=>p!==c.bowler&&(c.used[p.n]||0)<limit(m));if(!can.length)can=list.filter(p=>p!==c.bowler);
ui.innerHTML="";ask("Over "+(over+1),"Bowler pasand karo (max "+limit(m)+" over)",can.map(p=>[p.n+" · "+p.s+" ("+(c.used[p.n]||0)+")",()=>{c.bowler=p;c.over=over;c.used[p.n]=(c.used[p.n]||0)+1;bowlUI()}]))};
/* ---- powerplay: no defensive field ---- */
const power=m=>m&&m.b<Math.ceil(m.o*.3)*6;
const baseField=setField;setField=function(i){baseField(i==2&&power(S.m)?0:i)};
/* ---- ball by ball ---- */
const talk=t=>{if(!cfg.lang||mute)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="hi-IN";speechSynthesis.speak(u)}catch(e){}};
const HI={"RUN OUT!":"रन आउट! सीधा थ्रो और बल्लेबाज़ क्रीज़ से बाहर!","STUMPED!":"स्टंप आउट! विकेटकीपर की बिजली जैसी फुर्ती!"};
const baseSay=say;say=function(k){if(!HI[k])return baseSay(k);talk(HI[k]);return HI[k]};
let note="",legbye=false;
window.judge=function(m,out,runs,shot){note="";legbye=false;
if(m.freehit&&out){out="";runs=0;note="FREE HIT · NOT OUT"}
else if(out=="BOWLED!"&&B.spin&&shot&&shot!="Defend"&&Math.random()<.35)out="STUMPED!";
else if(!out&&runs>0&&runs<4&&Math.random()<.04){out="RUN OUT!";runs--}
else if(!out&&!runs&&Math.random()<.06){runs=1;legbye=true;note="LEG BYE"}
return{out,runs}};
let review=null;
const baseResult=result;
result=function(){const m=S.m,c=crease(m),inBat=userBat(m);
const nb=Math.random()<.025,wide=!nb&&!B.shot&&Math.random()<(inBat?.04:.01+(1-(B.acc||0))*.08);
if(nb||wide){m.r++;m.last.push(nb?"Nb":"Wd");if(m.last.length>6)m.last.shift();if(nb)m.freehit=true;
msg=nb?"NO BALL":"WIDE";sub=nb?"Agalo ball FREE HIT":"+1 run";talk(nb?"नो बॉल! अगली गेंद फ्री हिट होगी!":"वाइड बॉल, एक अतिरिक्त रन।");
B=null;ui.innerHTML="";setTimeout(()=>{if(S.m===m)next()},2200);return}
const name=batter().n,bw=bowler().n,r=m.r,w=m.w,key=m.inn+":";baseResult();m.freehit=false;
const runs=m.r-r,out=m.w>w,kind=out?msg:"",st=m.st||{};
if(legbye&&st[key+"b"+name]){st[key+"b"+name][0]-=1;st[key+"w"+bw][1]-=1}
if((kind=="RUN OUT!")&&st[key+"w"+bw])st[key+"w"+bw][2]-=1;
if(note)sub=note+" · "+sub;
if(runs%2)swapEnds(c);
const who=out?(kind=="RUN OUT!"&&runs%2?"n":"s"):null;
if(m.b%6==0){swapEnds(c)}
const end=who&&m.b%6==0?(who=="s"?"n":"s"):who;
review=null;
if(end&&(kind=="LBW!"||kind=="CATCH OUT!"))review={type:"out",end,bw,key,side:inBat?"me":"them",mine:inBat};
else if(!out&&!runs&&!inBat&&Math.random()<.1)review={type:"appeal",end:m.b%6==0?"n":"s",bw,key,side:"me",mine:true};
if(end&&!(review&&review.type=="out"))leave(m,end)};
function leave(m,end){const c=crease(m);c.gone.push(c[end]);const rest=free(c);if(!rest.length)return;if(userBat(m))c.fresh=end;else c[end]=rest[0]}
/* ---- DRS: two reviews for each side ---- */
const baseNext=next;
next=function(){const m=S.m;if(!review)return baseNext();const v=review,c=crease(m),left=c.rev[v.side];review=null;
const settle=()=>{if(v.type=="out")leave(m,v.end);baseNext()};
if(left<1||(v.type=="out"&&!v.mine))return settle();
ui.innerHTML="";
ask(v.type=="out"?"OUT! Review levo chhe?":"Appeal: umpire e NOT OUT aapyu",("DRS baki: "+left),[["📺 Review (DRS)",()=>{
ask("Third umpire","Ball tracking joi rahya chhe...",[]);
setTimeout(()=>{if(S.m!==m)return;const x=Math.random(),win=x<.3,call=!win&&x<.45,wk=v.key+"w"+v.bw,st=(m.st||{})[wk];
if(!win&&!call)c.rev[v.side]--;
if(win&&v.type=="out"){m.w--;m.last[m.last.length-1]=0;if(st)st[2]--}
else if(win){m.w++;m.last[m.last.length-1]="W";if(st)st[2]++}
const nowOut=v.type=="out"?!win:win,title=nowOut?"OUT":"NOT OUT";
talk(win?"फ़ैसला बदल गया! "+(nowOut?"आउट!":"नॉट आउट!"):"अंपायर का फ़ैसला बरक़रार।");
ask(title,(win?"Decision badlayo":call?"Umpire's call · review bachi gayu":"Decision e j rahyo · review gayu"),[["Aagal",()=>{if(nowOut)leave(m,v.end);baseNext()}]])},1800)}],["Aagal ramo",settle]])};
/* ---- tie: super over ---- */
const tieNext=next;
next=function(){const m=S.m;tieNext();if(S.m===m&&S.screen=="end"&&m.r==m.target-1&&!m.round&&!m.super){ui.innerHTML="";ask("MATCH TIE!","Super Over thi faisalo",[["🔥 Super Over",()=>{match(1);S.m.super=true}],["Home",()=>home()]])}};
/* ---- a different height, build, skin tone, hair and beard for each player ---- */
const SKIN=["#e0ac85","#c98e63","#b07548","#96603a","#7d4f30"],HAIR=["#141010","#241812","#3b2618"];
const hash=t=>[...t].reduce((h,ch)=>(h*31+ch.charCodeAt(0))>>>0,7);
const people=[striker,runner,bowl,keeper,...field].map(p=>{let head=null;p.root.traverse(o=>{const q=o.isMesh&&o.geometry&&o.geometry.parameters;if(q&&q.radius===.23)head=o});
const hair=new THREE.MeshLambertMaterial({color:"#141010"}),dark=new THREE.MeshBasicMaterial({color:"#171210"});
const add=(geo,mat,x,y,z)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);p.root.add(o);return o};
[-.085,.085].forEach(x=>{add(new THREE.SphereGeometry(.028,6,6),dark,x,2.12,-.215);add(new THREE.BoxGeometry(.09,.02,.02),hair,x,2.17,-.215)});
add(new THREE.BoxGeometry(.1,.018,.02),dark,0,2.0,-.215);
const back=add(new THREE.SphereGeometry(.24,12,10,0,6.283,.6,1.5),hair,0,2.1,.035),beard=add(new THREE.SphereGeometry(.2,12,8,0,6.283,1.9,1.1),hair,0,2.11,-.05);
return{p,head,hair,back,beard,name:null}});
function dress(x,name){if(x.name===name)return;x.name=name;const h=hash(name),tall=.93+(h%15)/100,wide=.92+((h>>4)%19)/100;
x.p.root.scale.set(wide,tall,wide);if(x.head)x.head.material.color.set(SKIN[(h>>8)%SKIN.length]);x.hair.color.set(HAIR[(h>>12)%HAIR.length]);x.beard.visible=(h>>16)%3>0}
const baseScene=scene;
scene=function(now){baseScene(now);const m=S.m;if(!m)return;const bw=bowler(),rest=fields(m).filter(p=>p.n!=bw.n),two=partner();
dress(people[0],batter().n);if(two)dress(people[1],two.n);dress(people[2],bw.n);people.slice(3).forEach((x,i)=>rest[i]&&dress(x,rest[i].n))};
})();
