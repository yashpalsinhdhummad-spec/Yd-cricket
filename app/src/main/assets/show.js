/* scoreboard, milestone and wicket celebrations, shot and ball selection */
(()=>{
window.BOARD=true;
/* ---- shot and ball selection ---- */
const SHOTS=["Auto","Defend","Drive","Loft","Pull","Cut","Sweep","Flick","Helicopter","Scoop"],ANG={Defend:0,Drive:0,Loft:.3,Pull:-1.1,Cut:1.2,Sweep:-1.4,Flick:-.8,Helicopter:-.6,Scoop:2.9};
const LINE={Leg:-14,Middle:0,Off:14},LEN={Full:.84,Good:.68,Short:.5};
let shot="Auto",line="Middle",len="Good",shown="";
const css=document.createElement("style");
css.textContent=`#pickbar{position:absolute;right:4px;top:17cqh;z-index:3;display:grid;grid-template-columns:1fr 1fr;gap:1cqh;width:25cqw}
#pickbar[hidden]{display:none}
#pickbar button{padding:0;height:8.6cqh;font:800 3.1cqh system-ui;border-radius:2cqh;background:#0b1530d9}
#pickbar button.gold{background:#f5b82e;color:#1b1300}
#pickbar small{grid-column:1/-1;font:800 3cqh system-ui;text-align:center;text-shadow:0 1px 3px #000}`;
document.head.append(css);
const bar=document.createElement("div");bar.id="pickbar";bar.hidden=true;main.append(bar);
const chip=(text,on,go)=>{const b=document.createElement("button");b.type="button";b.textContent=text;b.className=on?"gold":"";b.onpointerdown=e=>{e.preventDefault();go();shown=""};bar.append(b)};
const head=t=>{const s=document.createElement("small");s.textContent=t;bar.append(s)};
function picks(){const m=S.m,play=m&&(S.screen=="match"||S.screen=="aim"),mode=!play?"":userBat(m)?"bat":"bowl",key=mode+shot+line+len;if(key==shown)return;shown=key;bar.hidden=!mode;bar.innerHTML="";
if(mode=="bat"){head("SHOT");SHOTS.forEach(s=>chip(s,s==shot,()=>shot=s))}
if(mode=="bowl"){head("LINE");Object.keys(LINE).forEach(k=>chip(k,k==line,()=>line=k));chip("Field "+(cfg.field+1),false,()=>{setField((cfg.field+1)%3)});head("LENGTH");Object.keys(LEN).forEach(k=>chip(k,k==len,()=>len=k))}}
const baseSwing=swing;
swing=function(s){if(B&&!B.shot&&shot!="Auto"){if(s=="Defend"){B.ang=ANG[shot];B.loft=shot=="Loft"||shot=="Helicopter"}if(shot=="Loft")B.loft=true;s=shot}baseSwing(s)};
const MORE={Fast:["Bouncer","Yorker","Good length","In swing","Out swing","Slower ball"],Swing:["In swing","Out swing","Yorker","Bouncer","Cutter","Slower ball"],"Off spin":["Off break","Arm ball","Doosra","Carrom ball","Slower ball","Yorker"],"Leg spin":["Leg break","Googly","Flipper","Top spin","Slider","Yorker"],Medium:["Slower ball","Cutter","Good length","In swing","Out swing","Yorker"]};
options=s=>MORE[s]||MORE.Medium;
const baseDeliver=deliver;
deliver=function(k,acc){const free=!B&&!H;baseDeliver(k,acc);if(!free||!B||userBat(S.m))return;
B.x=LINE[line]+rnd(7)-3;if(!/Yorker|Bouncer/.test(B.k))B.len=LEN[len]+Math.random()*.04;if(B.k=="Carrom ball")B.turn=-30};
/* ---- celebrations ---- */
let party=null;
const confetti=n=>{for(let i=0;i<n;i++)fx.push({x:rnd(400),y:120+rnd(60),vx:Math.random()*6-3,vy:Math.random()*5-4,l:110,c:"hsl("+rnd(360)+" 90% 62%)"})};
function celebrate(type,title,name,delay){const t=performance.now()+delay;party={type,title,name,t,end:t+2800,popped:false,m:S.m}}
const baseResult=result;
result=function(){const m=S.m,bat=batter().n,bw=bowler().n,key=m.inn+":b"+bat,before=((m.st||{})[key]||[0])[0],r=m.r,w=m.w;baseResult();
const after=((m.st||{})[key]||[0])[0],mark=[200,150,100,50].find(n=>before<n&&after>=n),team=[200,150,100,50].find(n=>r<n&&m.r>=n);
if(m.w>w)celebrate("wicket","WICKET!",bw+"  ·  "+bat+" "+after,900);
else if(mark)celebrate("run",mark+" RUNS!",bat,1300);
else if(team)celebrate("run","TEAM "+team,TEAMS[userBat(m)?S.team:m.opp][0],1300)};
const baseNext=next;
next=function(){const m=S.m,wait=party&&party.m===m?party.end-performance.now():0;if(wait>0){setTimeout(()=>{if(S.m===m)next()},wait+30);return}party=null;baseNext()};
const baseScene=scene;
scene=function(now){baseScene(now);if(!party||party.m!==S.m||now<party.t||now>party.end)return;
if(!party.popped){party.popped=true;confetti(120);if(typeof cheer=="function")cheer()}
const u=(now-party.t)/2800,hop=Math.abs(Math.sin(now/170))*.3;
if(party.type=="run"){const p=striker.root;p.position.set(-.75,hop*.5,8.2);p.rotation.y=-.5+Math.sin(u*6)*.5;striker.legs.forEach(l=>l.rotation.x=0);
holdBat(V(.1,1,-.15),V(.55,2.15,-.15));striker.arms[0].rotation.set(0,0,-2.6);striker.arms[0].scale.set(1,1,1);
const a=2.4+u*1.5;cam.position.set(-.75+Math.sin(a)*5,2.6,8.2+Math.cos(a)*5);cam.lookAt(-.75,1.6,8.2)}
else{const bx=-1,bz=-8;bowl.root.position.set(bx,hop,bz);bowl.root.rotation.set(0,Math.PI*.15,0);bowl.arms[0].rotation.set(0,0,-2.7);bowl.arms[1].rotation.set(0,0,2.7);
const k=Math.min(1,u*1.8);[keeper,...field.slice(0,4)].forEach((f,i)=>{const a=i*1.256,from=f.root.position,tx=bx+Math.sin(a)*1.5,tz=bz+Math.cos(a)*1.5;
from.set(from.x+(tx-from.x)*k,hop*(i%2),from.z+(tz-from.z)*k);f.root.lookAt(bx,0,bz);f.root.rotateY(Math.PI);f.arms.forEach((arm,j)=>arm.rotation.set(0,0,(j?1:-1)*2.6))});
cam.position.set(bx+4.5-u*1.5,3.4,bz+6);cam.lookAt(bx,1.4,bz)}};
/* ---- scoreboard and banner ---- */
const box=(x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,8);else g.rect(x,y,w,h);g.fill()};
const text=(t,x,y,size,c,align,max)=>{g.font="800 "+size+"px system-ui";g.fillStyle=c||"#fff";g.textAlign=align||"left";g.fillText(t,x,y,max)};
function board(){const m=S.m,st=m.st||{},key=m.inn+":",t=userBat(m)?S.team:m.opp,list=userBat(m)?m.me:m.them;
const one=list[m.w]?list[m.w].n:"",two=list[m.w+1]?list[m.w+1].n:"",bw=bowler().n,c=st[key+"w"+bw]||[0,0,0],runs=n=>st[key+"b"+n]||[0,0];
box(10,8,700,46,"#07102af2");box(10,8,190,46,TEAMS[t][1]);text(TEAMS[t][0],20,38,19,"#fff","left",170);
text(m.r+"-"+m.w,214,41,32,"#ffd24a");text(Math.floor(m.b/6)+"."+m.b%6+" / "+m.o+" ov",330,38,17);
text("CRR "+(m.b?(m.r*6/m.b).toFixed(2):"0.00"),450,38,15,"#9fb4ee");
if(m.target){const need=Math.max(0,m.target-m.r),left=m.o*6-m.b;text("Joie "+need+" ("+left+" ball)",698,38,16,"#ffd24a","right",170)}
box(10,56,700,32,"#101c45ee");
text("▶ "+one+"  "+runs(one)[0]+" ("+runs(one)[1]+")",20,77,14,"#fff","left",180);
text(two+"  "+runs(two)[0]+" ("+runs(two)[1]+")",212,77,14,"#9fb4ee","left",150);
text(bw+"  "+c[2]+"-"+c[1],375,77,14,"#fff","left",150);
(m.last||[]).forEach((v,i)=>{const x=545+i*27;g.fillStyle=v=="W"?"#d62828":v==6?"#8b3fd6":v==4?"#1f9d55":"#33416e";g.beginPath();g.arc(x,72,11,0,7);g.fill();text(String(v),x,77,13,"#fff","center")})}
const baseDraw=draw;
draw=function(now){baseDraw(now);picks();const m=S.m;if(!m||!["match","aim","break"].includes(S.screen))return;
g.setTransform(cv.width/1067,0,0,cv.width/1067,0,0);board();
if(party&&party.m===m&&now>=party.t&&now<=party.end){const k=Math.min(1,(now-party.t)/220),w=620*k,red=party.type=="wicket";
box(533-w/2,430,w,96,red?"#b3121ff2":"#e59a00f2");if(k==1){text(party.title,533,478,46,"#fff","center",580);text(party.name,533,510,20,"#fff","center",580)}}
g.textAlign="center"};
})();
