/* toss and choosing your own XI */
(()=>{
const team=i=>TEAMS[i][0];
/* ---- toss ---- */
const baseInnings=innings;
innings=function(){const m=S.m;if(m.inn!=1||m.tossed)return baseInnings();
S.screen="toss";B=null;msg="TOSS";sub=team(S.team)+"  vs  "+team(m.opp);
const call=c=>{const coin=rnd(2),mine=coin==c,face=["Heads","Tails"][coin];msg=face+"!";
const go=bf=>{m.bf=bf;m.tossed=true;m.toss=team(mine?S.team:m.opp)+" ने टॉस जीता और पहले "+(mine!=bf?"बल्लेबाज़ी":"गेंदबाज़ी")+" करने का फ़ैसला किया। ";innings()};
if(mine){sub="Tame toss jitya!";panel("<p>Pehla shu karvu?</p>",[["🏏 Batting",()=>go(false),"gold"],["🎯 Bowling",()=>go(true),"gold"]],"two")}
else{const oppBats=rnd(2)==0;sub=team(m.opp)+" toss jityu";panel("<p>Te pehla "+(oppBats?"batting":"bowling")+" karshe.</p>",[["Match sharu karo",()=>go(oppBats),"gold"]],"two")}};
panel("<p>Coin uchhale chhe... tame bolo</p>",[["Heads",()=>call(0),"gold"],["Tails",()=>call(1),"gold"],["Home",home]],"two")};
/* ---- choose the playing XI by hand (tap order = batting order) ---- */
function chooseXI(t,done){const all=t<LEAGUE?SQUADS[t]:t==IN_T?INDIA:null;if(!all)return done();
let xi=[...(t==IN_T?indiaXI():XI[t]||defaultXI(t))];
const show=()=>{const top=ui.scrollTop;view(team(t),"Playing XI: "+xi.length+"/11","",[[xi.length==11?"✅ Aagal vadho":"11 player pasand karo",()=>{if(xi.length!=11)return;XI[t]=xi;store("ydxi",XI);if(S.squad&&S.squad.team==t){S.squad=null;keep()}done()},"gold"],
...all.map((p,i)=>{const at=xi.indexOf(i);return[(at<0?"➕ ":(at+1)+". ")+p.n+"  ·  "+p.r,()=>{if(at>=0)xi.splice(at,1);else if(xi.length<11)xi.push(i);show()},at<0?"":"gold"]}),["← Pachha",home]],"one menu");ui.scrollTop=top};
show()}
const baseOvers=overs;
overs=function(t=S.team,opp,tour){if(S.squad&&S.squad.team==t)return baseOvers(t,opp,tour);S.team=t;chooseXI(t,()=>baseOvers(t,opp,tour))};
})();
