/* menu song: loops in the menus, stops while a match is on */
(()=>{
if(cfg.music===undefined)cfg.music=1;
const bg=new Audio();bg.loop=true;bg.volume=.6;let ready=false;
fetch("audio/theme.mp3").then(r=>r.blob()).then(b=>{bg.src=URL.createObjectURL(new Blob([b],{type:"audio/mpeg"}));ready=true;sync()}).catch(()=>{});
function sync(){if(!ready)return;const on=cfg.music&&!cfg.mute&&!S.m&&!window.appPaused&&!document.hidden;if(on){if(bg.paused){const p=bg.play();p&&p.catch(()=>{})}}else if(!bg.paused)bg.pause()}
addEventListener("pointerup",()=>setTimeout(sync,60));addEventListener("click",sync);document.addEventListener("visibilitychange",sync);setInterval(sync,500);
window.syncMusic=sync;
const s0=settings;
settings=function(){s0();const b=document.createElement("button");b.textContent="🎵 Music: "+(cfg.music?"Chalu":"Bandh");b.onclick=()=>{cfg.music=cfg.music?0:1;store("ydcfg",cfg);sync();settings()};ui.lastChild.prepend(b)};
})();
