/* opening screen and game-style main menu */
(()=>{
const css=document.createElement("style");
css.textContent=`main{container-type:size}
#splash,#hub{position:absolute;inset:0;z-index:5;overflow:hidden}
#hub[hidden],#splash[hidden]{display:none}
#splash{z-index:6;background:radial-gradient(circle at 50% 40%,#14307a,#03060f 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqh;transition:opacity .4s}
#splash img{height:66cqh;border-radius:50%;animation:pop .7s ease-out}
.load{width:46cqw;height:2.4cqh;border-radius:9px;background:#ffffff26;overflow:hidden}.load i{display:block;height:100%;width:0;background:linear-gradient(90deg,#f5b82e,#fff1a8);transition:width 2.2s ease-in-out}
#splash p{margin:0;font:800 4.4cqh system-ui;letter-spacing:.3em;color:#ffd24a;min-height:1.4em}
#splash.ready p{animation:blink 1s infinite}
#hub{background:linear-gradient(105deg,#040a1cf2 0%,#0a1a4ab0 55%,#04081866 100%);display:flex;flex-direction:column;padding:3cqh 2.5cqw;gap:3cqh;animation:in .35s ease-out}
#hub header{display:flex;align-items:center;gap:2cqw}
#hub header img{height:15cqh;border-radius:50%}
#hub h1{margin:0;flex:1;font:italic 900 7.5cqh system-ui;text-shadow:0 .5cqh 0 #000a}#hub h1 b{color:#ffd24a}
#hub .chip{padding:1.6cqh 2cqw;border-radius:99px;background:#000a;border:1px solid #ffd24a88;font:700 3.8cqh system-ui}
#hub .tiles{flex:1;display:grid;grid-template-columns:1.5fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:2.5cqh 1.6cqw;min-height:0;padding-bottom:5cqh}
#hub button{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;text-align:left;padding:2cqh 1.6cqw;border-radius:2.6cqh;border:2px solid #ffffff33;box-shadow:0 1.2cqh 2.4cqh #0009}
#hub button i{font-style:normal;font-size:11cqh;line-height:1.1;margin-bottom:auto}
#hub button b{font:italic 900 5.4cqh system-ui;text-transform:uppercase}#hub button small{font:600 3.2cqh system-ui;opacity:.85}
#hub button.big{grid-row:span 2;background:linear-gradient(155deg,#ffc93c,#e0521b)}#hub button.big i{font-size:28cqh}#hub button.big b{font-size:9cqh}
@keyframes pop{from{transform:scale(.6);opacity:0}}@keyframes in{from{transform:translateX(-4cqw);opacity:0}}@keyframes blink{50%{opacity:.25}}`;
document.head.append(css);
const make=(tag,id,html)=>{const e=document.createElement(tag);e.id=id;e.innerHTML=html;main.append(e);return e};
const hub=make("div","hub",'<header><img src="logo.jpg" alt=""><h1><b>YD</b> CRICKET GAME</h1><span class="chip"></span></header><div class="tiles"></div>');
hub.hidden=true;
const chip=hub.querySelector(".chip"),tiles=hub.querySelector(".tiles");
[["🏏","Quick Match","Turant ramo",()=>group(t=>opponent(t)),"big","#0000"],
["🏆","Tournament","3 match",()=>group(t=>overs(t,null,1)),"","linear-gradient(155deg,#8b3fd6,#341466)"],
["🔨","Auction","Team banavo",()=>teams(0,i=>{S.team=i;startAuction()}),"","linear-gradient(155deg,#12a37f,#06402f)"],
["👕","My Team","Players",()=>group(squadView),"","linear-gradient(155deg,#2571e8,#0b2463)"],
["⚙️","Settings","Graphics, awaj",()=>settings(),"","linear-gradient(155deg,#5b6785,#1b2238)"]].forEach(([icon,name,hint,go,cls,bg])=>{
const b=document.createElement("button");b.type="button";b.className=cls;if(!cls)b.style.background=bg;b.innerHTML="<i>"+icon+"</i><b>"+name+"</b><small>"+hint+"</small>";
b.onclick=()=>{hub.hidden=true;go()};tiles.append(b)});
const hubPanel=panel;panel=function(...a){hub.hidden=true;hubPanel(...a)};
const hubHome=home;home=function(){hubHome();chip.textContent="⭐ "+TEAMS[S.team][0];hub.hidden=false};
const splash=make("div","splash",'<img src="logo.jpg" alt="YD Cricket Game"><div class="load"><i></i></div><p></p>');
const bar=splash.querySelector("i"),tip=splash.querySelector("p");
setTimeout(()=>bar.style.width="100%",60);
setTimeout(()=>{splash.className="ready";tip.textContent="TAP TO PLAY"},2400);
splash.onclick=()=>{if(splash.className!="ready")return;splash.style.opacity=0;setTimeout(()=>splash.hidden=true,420)};
if(S.screen=="home")home()})();
