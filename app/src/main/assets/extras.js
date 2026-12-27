/* Menus, settings, international teams, player editor, tournament */
const LEAGUE=10;
[["India","#1763d6"],["Australia","#f2c200"],["England","#1b2a6b"],["Pakistan","#0f7a3d"],["South Africa","#0b8a4a"],["New Zealand","#222831"],["Sri Lanka","#23408e"],["Bangladesh","#0b6b4f"],["West Indies","#7a1538"],["Afghanistan","#1f7ae0"]].forEach(t=>TEAMS.push(t));
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){}return null};
const names=store("ydn")||{},cfg=Object.assign({level:1,quality:1,view:1,overs:2,mute:false},store("ydcfg")||{});
const basePlayer=player;
player=function(id){const p=basePlayer(id);p.id=id;if(names[id])p.n=names[id];return p};
const LEVEL=["Easy","Medium","Hard"],QUAL=["Low (lag ochho)","Medium","High"],VIEW=["Najik","Normal","Dur"];
function applyCfg(){R.setPixelRatio([.7,1,1.4][cfg.quality]);cam.fov=[42,50,62][cfg.view];cam.updateProjectionMatrix();mute=cfg.mute;$("snd").textContent=mute?"🔇 Commentary bandh":"🔊 Commentary chalu";store("ydcfg",cfg)}
$("snd").onclick=()=>{cfg.mute=!cfg.mute;if(cfg.mute){stopVoiceSafe()}applyCfg()};
function stopVoiceSafe(){try{if(typeof stopVoice=="function")stopVoice();speechSynthesis.cancel()}catch(e){}}
const baseSwing=swing;
swing=function(s){const had=B&&B.shot;baseSwing(s);if(!had&&B)B.err*=[.65,1,1.35][cfg.level]};

const style=document.createElement("style");
style.textContent=".one{grid-template-columns:1fr}.menu button{text-align:left;padding:15px 16px;background:linear-gradient(90deg,#1e3a8a,#111c3d)}.menu button.gold{background:linear-gradient(90deg,#f5b82e,#e08a00)}#ui input{width:100%;padding:12px;border-radius:10px;border:1px solid #3c5699;background:#0d1634;color:#fff;font-size:16px}";
document.head.append(style);
function view(title,text,html,btns,cls){msg=title;sub=text;panel(html||"",btns,cls)}

home=function(){S.screen="home";S.m=null;B=H=OUT=meter=null;fx=[];view("YD CRICKET","League · World · Auction","",[
["⚡ Quick Match",()=>group(t=>opponent(t)),"gold"],["🏆 Tournament (3 match)",()=>group(t=>overs(t,null,1))],["🔨 Auction",()=>teams(0,i=>{S.team=i;startAuction()})],["👕 Teams & Players",()=>group(squadView)],["⚙️ Settings",settings],["❓ Kem ramvu",help]],"one menu")};
function group(then){view("TEAMS","Group pasand karo","",[["🏏 League teams",()=>teams(0,then),"gold"],["🌍 International",()=>teams(LEAGUE,then),"gold"],["← Pachha",home]],"one menu")}
function teams(from,then){view(from?"WORLD":"LEAGUE","Team pasand karo","",[...TEAMS.slice(from,from+LEAGUE).map((t,i)=>[t[0],()=>then(from+i)]),["← Pachha",home]],"two")}
function opponent(t){const from=t<LEAGUE?0:LEAGUE;view("VS","Same team pasand karo","",[...TEAMS.slice(from,from+LEAGUE).map((x,i)=>[x[0],from+i]).filter(x=>x[1]!=t).map(([n,i])=>[n,()=>overs(t,i,0)]),["← Pachha",home]],"two")}
function overs(t=S.team,opp,tour){view(TEAMS[t][0],"Ketli overs?","",[...[2,5,10,20].map(o=>[o+" overs",()=>{cfg.overs=o;store("ydcfg",cfg);S.team=t;start(o,opp,tour?1:0)},o==cfg.overs?"gold":""]),["← Pachha",home]],"two")}
const baseMatch=match;
function rival(t,used){const from=t<LEAGUE?0:LEAGUE;let o;do o=from+rnd(LEAGUE);while(o==t||used.includes(o));return o}
function start(o,opp,round,used=[]){baseMatch(o);const m=S.m;m.opp=opp??rival(S.team,used);m.them=squadOf(m.opp);m.round=round;m.used=[...used,m.opp];innings()}
match=function(o){const old=S.m;start(o,old&&old.opp,old?old.round:0,old&&old.used?old.used.slice(0,-1):[])};
const ROUND=["","Quarter Final","Semi Final","FINAL"];
const baseNext=next;
next=function(){const m=S.m;baseNext();if(S.screen!="end"||!m.round)return;const won=m.r!=m.target-1&&(m.r>=m.target)==!!m.bf;
if(!won)view(msg,"Tournament bahar","",[["Fari tournament",()=>start(m.o,null,1),"gold"],["Home",home]],"two");
else if(m.round==3)view("CHAMPIONS 🏆",TEAMS[S.team][0],"",[["Home",home,"gold"]],"one");
else view("JIT! 🎉","Havey "+ROUND[m.round+1],"",[[ROUND[m.round+1]+" ramo",()=>start(m.o,null,m.round+1,m.used),"gold"],["Home",home]],"two")};

function squadView(t){const list=squadOf(t);view(TEAMS[t][0],"Player dabavi naam badlo","",[...list.map(p=>[(p.r=="Bat"?"🏏 ":p.r=="Bowl"?"🎯 ":"⭐ ")+p.n+"  ·  Bat "+p.bat+"  Bowl "+p.bowl+"  ·  "+p.s,()=>rename(t,p)]),["← Pachha",home]],"one menu")}
function rename(t,p){view(p.n,p.r+" · "+p.s,'<input id="pname" maxlength="24" aria-label="Player nu naam">',[["Save",()=>{const v=$("pname").value.replace(/[<>&"]/g,"").trim();if(v){names[p.id]=v;const q=S.squad&&S.squad.list.find(x=>x.id===p.id);if(q){q.n=v;keep()}}else delete names[p.id];store("ydn",names);squadView(t)},"gold"],["← Pachha",()=>squadView(t)]],"two");$("pname").value=p.n}

function settings(){const row=(label,key,list)=>[label+": "+list[cfg[key]],()=>{cfg[key]=(cfg[key]+1)%list.length;applyCfg();settings()}];
view("SETTINGS","Dabavine badlo","",[row("🎚️ Difficulty","level",LEVEL),row("🖥️ Graphics","quality",QUAL),row("🎥 Camera","view",VIEW),["🔊 Commentary: "+(cfg.mute?"Bandh":"Chalu"),()=>{cfg.mute=!cfg.mute;stopVoiceSafe();applyCfg();settings()}],["← Pachha",home,"gold"]],"one menu")}
function help(){view("KEM RAMVU","","<p><b>Batting:</b> je baju swipe, te baju shot. Lambo swipe = hava ma. Tap = defend.<br><b>Bowling:</b> ball pasand karo, marker lila bhag ma hoy tyare Release.</p>",[["← Pachha",home,"gold"]],"one")}

applyCfg();
if(S.screen=="home")home();
