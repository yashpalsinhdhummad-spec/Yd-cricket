/* home grounds (drawn from their best known features) and a two-handed batting action */
(()=>{
/* ---------- grounds ---------- */
const old={stand:[stand],towers:[],beams:[]};
sc.traverse(o=>{const q=o.geometry&&o.geometry.parameters;if(o.isPoints&&o.material.size===1.3)old.stand.push(o);else if(o.isMesh&&q){if(q.height===30&&q.radiusBottom===.6||q.width===7&&q.height===3.5)old.towers.push(o);else if(q.radiusBottom===9&&q.height===40)old.beams.push(o)}});
const VENUE={
ahd:{name:"Narendra Modi Stadium · Ahmedabad",tiers:[["#1d4ed8","#f97316",2,9,51,60],["#f59e0b","#1e40af",10.4,16,61,72]],roof:{y:17.2,r:67,w:9,c:"#eef2f7"},led:true,posts:36,post:"#cfd6e4",towers:false},
mum:{name:"Wankhede Stadium · Mumbai",tiers:[["#1e63d6","#38a3f5",2,7.6,51,59],["#1749a8","#2f8be8",9,14,59.5,68]],roof:{y:15.8,r:64,w:8,c:"#dbe7f5",gaps:true},posts:16,post:"#9fb3cf",towers:true},
kol:{name:"Eden Gardens · Kolkata",tiers:[["#15803d","#eab308",2,8.5,51,61],["#166534","#f1e4b8",9.4,13,61.5,68]],roof:{y:14.6,r:65,w:6,c:"#8b1e2d",gaps:true},club:"#efe3c2",towers:true},
jai:{name:"Sawai Mansingh Stadium · Jaipur",tiers:[["#c2557a","#e8a0b4",2,9.5,51,62]],arches:true,towers:true},
std:null};
const ORDER=["auto","ahd","mum","kol","jai","std"],LABEL={auto:"Home ground",ahd:"Ahmedabad",mum:"Mumbai",kol:"Kolkata",jai:"Jaipur",std:"YD Arena"},HOME={0:"ahd",1:"mum",4:"kol",6:"jai"};
const group=new THREE.Group();sc.add(group);
const seats=(a,b)=>label(256,128,x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?a:b;x.fillRect(i*32,0,30,128);x.fillStyle="#d8dde8";x.fillRect(i*32+30,0,2,128)}
for(let y=4;y<128;y+=8)for(let i=3;i<256;i+=6){if(Math.random()<.72){x.fillStyle="hsl("+rnd(360)+" 55% "+(45+rnd(35))+"%)";x.fillRect(i+rnd(2),y,3,4)}}x.fillStyle="#0006";for(let y=0;y<128;y+=32)x.fillRect(0,y,256,2)});
const add=(geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);group.add(o);return o};
const paint=(c,side)=>new THREE.MeshBasicMaterial({color:c,side:side===undefined?THREE.DoubleSide:side});
function clear(){Array.from(group.children).forEach(o=>{group.remove(o);o.geometry.dispose();if(o.material.map)o.material.map.dispose();o.material.dispose()})}
function build(v){clear();
v.tiers.forEach(([a,b,y0,y1,r0,r1])=>{const t=seats(a,b).t;t.wrapS=THREE.RepeatWrapping;t.repeat.set(10,1);add(new THREE.CylinderGeometry(r1,r0,y1-y0,80,1,true),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide}),0,(y0+y1)/2,0);
add(new THREE.CylinderGeometry(r0,r0,1.2,80,1,true),paint("#e5e9f2"),0,y0,0)});
if(v.roof){const {y,r,w,c,gaps}=v.roof,n=gaps?12:1;for(let i=0;i<n;i++){const o=add(new THREE.RingGeometry(r-w/2,r+w/2,gaps?8:80,1,i/n*6.283,6.283/n*(gaps?.82:1)),paint(c),0,y,0);o.rotation.x=-Math.PI/2}
if(v.led){const o=add(new THREE.TorusGeometry(r-w/2,.3,6,96),paint("#ffffff"),0,y-.2,0);o.rotation.x=Math.PI/2}}
for(let i=0;i<(v.posts||0);i++){const a=i/v.posts*6.283,r=v.roof.r+2;add(new THREE.CylinderGeometry(.25,.35,v.roof.y,6),paint(v.post),Math.sin(a)*r,v.roof.y/2,Math.cos(a)*r)}
if(v.club){const face=label(512,160,x=>{x.fillStyle=v.club;x.fillRect(0,0,512,160);x.fillStyle="#7a1f2b";x.fillRect(0,0,512,22);for(let i=0;i<14;i++){x.fillStyle="#33405f";x.fillRect(14+i*36,44,22,38);x.fillRect(14+i*36,104,22,38)}});add(new THREE.PlaneGeometry(30,10),face.m,0,7,-50.4)}
if(v.arches){const wall=label(512,128,x=>{x.fillStyle="#d9837e";x.fillRect(0,0,512,128);for(let i=0;i<8;i++){x.fillStyle="#f4d8cf";x.beginPath();x.arc(32+i*64,62,24,Math.PI,0);x.lineTo(56+i*64,118);x.lineTo(8+i*64,118);x.fill();x.fillStyle="#7c2f3a";x.beginPath();x.arc(32+i*64,66,16,Math.PI,0);x.lineTo(48+i*64,118);x.lineTo(16+i*64,118);x.fill()}});wall.t.wrapS=THREE.RepeatWrapping;wall.t.repeat.set(14,1);add(new THREE.CylinderGeometry(62.5,62.5,5,80,1,true),new THREE.MeshBasicMaterial({map:wall.t,side:THREE.BackSide}),0,12,0)}
const sign=label(1024,96,x=>{x.fillStyle="#07102a";x.fillRect(0,0,1024,96);x.fillStyle="#ffd24a";x.font="900 54px system-ui";x.textAlign="center";x.fillText(v.name,512,68,990)});
[0,Math.PI].forEach(a=>{const o=add(new THREE.PlaneGeometry(26,2.5),sign.m,Math.sin(a)*49.8,3.4,Math.cos(a)*49.8);o.lookAt(0,3.4,0)})}
if(cfg.venue===undefined)cfg.venue="auto";
let now_="";
function ground(){const id=cfg.venue=="auto"?HOME[S.team]||"std":cfg.venue;if(id===now_)return;now_=id;const v=VENUE[id];if(v)build(v);else clear()
old.stand.forEach(o=>o.visible=!v);old.towers.forEach(o=>o.visible=!v||v.towers)}
const s0=settings;
settings=function(){s0();const b=document.createElement("button");b.textContent="🏟️ "+LABEL[cfg.venue];b.onclick=()=>{cfg.venue=ORDER[(ORDER.indexOf(cfg.venue)+1)%ORDER.length];store("ydcfg",cfg);ground();settings()};ui.lastChild.prepend(b)};
/* ---------- batting: side-on stance, elbows, both gloves on the handle ---------- */
const p=striker,L=.47;
const headGroup=new THREE.Group();headGroup.position.set(0,2.1,0);
Array.from(p.root.children||[]).filter(o=>o.position.y>=1.95).forEach(o=>{p.root.remove(o);o.position.y-=2.1;headGroup.add(o)});p.root.add(headGroup);
let skin=null;headGroup.traverse(o=>{const q=o.geometry&&o.geometry.parameters;if(q&&q.radius===.23)skin=o});
const glove=new THREE.MeshLambertMaterial({color:"#f4f6fb"});
const limb=(r0,r1,m)=>{const g=new THREE.CylinderGeometry(r0,r1,1,10);g.translate(0,-.5,0);const o=new THREE.Mesh(g,m);p.root.add(o);return o};
const part=(geo,m)=>{const o=new THREE.Mesh(geo,m);p.root.add(o);return o};
const arms=[-1,1].map(side=>({side,up:limb(.115,.09,p.shirt),fore:limb(.085,.062,skin?skin.material:glove),joint:part(new THREE.SphereGeometry(.09,8,8),p.shirt),hand:part(new THREE.BoxGeometry(.15,.13,.15),glove)}));
const span=(o,a,b)=>{const d=b.clone().sub(a),n=Math.hypot(d.x,d.y,d.z);o.position.copy(a);o.scale.set(1,n,1);o.quaternion.setFromUnitVectors(DOWN,d.normalize())};
holdBat=function(dir,grip){p.arms.forEach(a=>a.visible=false);const back=p.root.quaternion.clone().invert(),d=dir.clone().normalize().applyQuaternion(back),h=grip.clone().applyQuaternion(back);
const y=d.clone().negate(),z=V(0,0,-1).addScaledVector(y,y.z);if(z.lengthSq()<.01)z.set(1,0,0).addScaledVector(y,-y.x);z.normalize();
/* keep the toe above the grass and both hands within arm's reach */
for(let n=0;n<4;n++){const toe=h.y+d.y*1.27;if(toe<.03)h.y+=.03-toe;[-1,1].forEach(side=>{const gap=h.clone().addScaledVector(d,side<0?0:.19).sub(V(side*.36,1.72,0)),len=Math.hypot(gap.x,gap.y,gap.z);if(len>.93)h.addScaledVector(gap,-(len-.93)/len)})}
p.bat.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z),y,z));p.bat.position.copy(h);
arms.forEach(a=>{const s=V(a.side*.36,1.72,0),w=h.clone().addScaledVector(d,a.side<0?0:.19),to=w.clone().sub(s),n=Math.hypot(to.x,to.y,to.z)||1,bend=Math.sqrt(Math.max(0,L*L-n*n/4));
const pole=V(a.side,-.7,.2),u=to.clone().multiplyScalar(1/n);pole.addScaledVector(u,-pole.dot(u)).normalize();
const e=s.clone().lerp(w,.5).addScaledVector(pole,bend);span(a.up,s,e);span(a.fore,e,w);a.joint.position.copy(e);a.hand.position.copy(w);a.hand.quaternion.copy(p.bat.quaternion)})};
/* [blade direction, hand position] at contact, through the ball and at the finish; off side is +x, bowler is -z */
function stroke_(shot,D){const k=(a,b)=>[V(...a),V(...b)];
const T={Defend:[k([0,-1,-.25],[.12,1.12,-.45]),k([0,-1,-.3],[.12,1.1,-.5]),k([0,-1,-.3],[.12,1.1,-.5]),-1.25],
Drive:[k([D.x*.25,-1,-.1],[D.x*.2+.15,1.05,-.38]),k([D.x,.15,D.z],[D.x*.4,1.35,-.5]),k([-.2,.75,.6],[-.05,1.85,-.2]),-.65],
Loft:[k([D.x*.25,-1,-.15],[D.x*.2+.15,1.05,-.4]),k([D.x,.95,D.z*.7],[D.x*.4,1.75,-.45]),k([0,.55,.85],[-.05,2.02,0]),-.55],
Pull:[k([.9,-.1,-.4],[.18,1.3,-.38]),k([-.3,0,-1],[-.2,1.38,-.48]),k([-.9,.35,.3],[-.32,1.58,0]),.5],
Cut:[k([.95,-.2,.3],[.32,1.2,-.05]),k([1,-.35,-.35],[.42,1.1,-.22]),k([.45,-.15,-.9],[.3,1,-.42]),-1.5],
Sweep:[k([.7,-.45,-.55],[.12,.78,-.48]),k([-.5,-.2,-.85],[-.18,.82,-.48]),k([-.8,.5,.3],[-.28,1.25,.05]),.35],
Flick:[k([.1,-1,-.25],[.12,1.05,-.38]),k([D.x,0,D.z],[D.x*.35,1.25,-.4]),k([D.x*.4,.8,.45],[-.22,1.6,-.1]),-.45],
Helicopter:[k([0,-1,-.35],[0,1,-.42]),k([-.85,.55,-.2],[-.22,1.5,-.35]),k([.4,.4,.82],[-.08,1.98,0]),-.4],
Scoop:[k([0,-.35,-.93],[0,.82,-.42]),k([0,.25,-.97],[0,1.05,-.45]),k([0,.9,.4],[0,1.42,-.1]),-.3]};
return T[shot]||T.Drive}
const LIFT=[V(.2,.75,.65),V(.25,1.38,.18)],STANCE=[V(.12,-1,-.12),V(.2,1.06,-.3)];
let cur=null,seen=null;
batting=function(now){
if(B&&B.shot)cur={sw:B.sw,a:B.ang||0,shot:B.shot,from:B};
else if(B&&S.m&&!userBat(S.m)&&now>=B.t&&(now-B.t)/B.dur>.84&&(!cur||cur.from!==B))cur={sw:now,a:0,shot:"Drive",from:B};
if(H&&H!==seen){seen=H;if(S.m&&!userBat(S.m)){const a=H.a||0;cur={sw:H.t-130,a,shot:Math.abs(a)>1.1?(a>0?"Cut":"Pull"):H.h>60?"Loft":"Drive",from:null}}}
if(B&&!B.shot&&cur&&cur.from!==B)cur=null;
const r=p.root,legs=p.legs,running=H&&(H.n%2||H.n==2)&&now-H.t>550;
legs[0].rotation.z=-.09;legs[1].rotation.z=.09;
if(cur&&!running&&now-cur.sw<1600){const k=Math.min(1,(now-cur.sw)/430),a=Math.max(-1.7,Math.min(1.7,cur.a)),[c,t,f,turn]=stroke_(cur.shot,V(Math.sin(a),0,-Math.cos(a)));
const seg=k<.3?[LIFT,c,k/.3]:k<.62?[c,t,(k-.3)/.32]:[t,f,(k-.62)/.38];
r.rotation.y=-1.25+(turn+1.25)*ease(k);headGroup.rotation.y=-r.rotation.y*.85;
const step=ease(Math.min(1,k*2.5));if(["Drive","Loft","Flick","Helicopter","Defend"].includes(cur.shot))legs[0].rotation.z=-.09-.45*step;else if(cur.shot!="Sweep")legs[1].rotation.z=.09+.35*step;
holdBat(mix(seg[0][0],seg[1][0],seg[2]),mix(seg[0][1],seg[1][1],seg[2]));return}
if(running){r.rotation.y=(H.n==2&&now-H.t>850)?Math.PI:0;headGroup.rotation.y=0;legs[0].rotation.z=legs[1].rotation.z=0;holdBat(V(.25,-.75,-.6),V(.42,1.05,-.25));return}
const u=B?(now-B.t)/B.dur:0,lift=ease((u-.3)/.4),tap=B?0:Math.max(0,Math.sin(now/260))*.07;
r.rotation.y=-1.25;headGroup.rotation.y=1.1;holdBat(mix(STANCE[0],LIFT[0],lift),mix(STANCE[1].clone().add(V(0,tap,0)),LIFT[1],lift))};
const prev=scene;scene=function(t){ground();prev(t);if(!S.m||S.screen=="home")batting(t)};
ground()})();
