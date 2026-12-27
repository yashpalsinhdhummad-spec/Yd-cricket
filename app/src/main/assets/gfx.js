/* Player kit, stadium, broadcast bar, field setting, swipe bowling */
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
function label(w,h,paint){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");paint(x,w,h);const t=new THREE.CanvasTexture(c);return{c,x,t,m:new THREE.MeshBasicMaterial({map:t,transparent:true})}}
/* players: shoulders, gloves, jersey number; pads and grill for batters and keeper */
[striker,runner,bowl,keeper,...field].forEach((p,i)=>{
const num=p.num=label(128,128,()=>{});let was;p.setNum=(v,name="")=>{if(v+name===was)return;was=v+name;const x=num.x;x.clearRect(0,0,128,128);x.fillStyle="#fff";x.strokeStyle="#000";x.lineWidth=8;x.textAlign="center";x.lineWidth=5;x.font="800 26px system-ui";x.strokeText(name,64,28,124);x.fillText(name,64,28,124);x.lineWidth=8;x.font="900 80px system-ui";x.strokeText(v,64,108);x.fillText(v,64,108);num.t.needsUpdate=true};p.setNum([18,45,93,8,7,33,63,99,19,77,1,12,27][i]);
mesh(new THREE.PlaneGeometry(.6,.6),num.m,0,1.5,.38,p.root);
[-.36,.36].forEach(x=>mesh(new THREE.SphereGeometry(.14,10,8),p.shirt,x,1.74,0,p.root));
p.arms.forEach(a=>mesh(box(.18,.18,.18),mat(i<2||i==3?"#f5f5f5":"#b98058"),0,-.82,0,a));
if(i<2||i==3){p.legs.forEach(l=>mesh(box(.26,.62,.12),mat("#f7f7f2"),0,-.68,-.13,l));
for(let k=0;k<3;k++)mesh(box(.4,.022,.022),mat("#c9ced8"),0,2.13-k*.08,-.27,p.root)}});
/* stadium: boards, big screen, day or night */
const boards=label(512,64,x=>{x.fillStyle="#0b1d51";x.fillRect(0,0,512,64);x.fillStyle="#ffd24a";x.font="900 40px system-ui";x.textAlign="center";x.fillText("★ YD CRICKET ★",256,46)});
for(let i=0;i<20;i++){const a=i/20*6.283,o=mesh(new THREE.PlaneGeometry(12,1.5),boards.m,Math.sin(a)*47,.9,Math.cos(a)*47);o.lookAt(0,.9,0)}
const big=label(512,240,()=>{});mesh(new THREE.PlaneGeometry(20,9.4),big.m,0,9,-48);let shown="";
function bigScreen(){const m=S.m,a=m&&S.screen!="home"?TEAMS[userBat(m)?S.team:m.opp][0]:"YD CRICKET",b=m&&S.screen!="home"?m.r+"/"+m.w:"LEAGUE";if(a+b==shown)return;shown=a+b;const x=big.x;x.fillStyle="#050a18";x.fillRect(0,0,512,240);x.textAlign="center";x.fillStyle="#fff";x.font="800 40px system-ui";x.fillText(a,256,80,480);x.fillStyle="#ffd24a";x.font="900 100px system-ui";x.fillText(b,256,195);big.t.needsUpdate=true}
const hemi=sc.children.find(c=>c.isHemisphereLight);
function sky(){const d=!!cfg.day;sc.background.set(d?"#8fc7f5":"#0a1233");sc.fog.color.set(d?"#8fc7f5":"#0a1233");sun.intensity=d?1.05:.85;if(hemi)hemi.intensity=d?.95:.7}
/* field setting for your bowling */
const FIELDS=[["Normal",FP.map(f=>[...f])],["Attack",[[-9,6],[9,5],[-16,14],[14,12],[0,-20],[-12,-14],[13,-15],[4,12],[-4,12]]],["Defend",[[-36,-12],[36,-10],[-34,26],[34,27],[0,-43],[-30,-30],[31,-31],[40,8],[-40,6]]]];
function setField(i){cfg.field=i;FIELDS[i][1].forEach((f,k)=>FP[k]=[...f]);window.FIELD=S.m&&!userBat(S.m)?[0,1,-1][i]:0;store("ydcfg",cfg)}
const baseBowlUI=bowlUI;
bowlUI=function(){setField(cfg.field||0);baseBowlUI();const b=document.createElement("button");b.textContent="🧤 Field: "+FIELDS[cfg.field][0];b.onclick=()=>{setField((cfg.field+1)%3);bowlUI()};ui.lastChild.append(b)};
const baseBatUI=batUI;
batUI=function(){FIELDS[0][1].forEach((f,k)=>FP[k]=[...f]);window.FIELD=0;baseBatUI()};
const baseSettings=settings;
settings=function(){baseSettings();const b=document.createElement("button");b.textContent=cfg.day?"☀️ Stadium: Day":"🌙 Stadium: Night";b.onclick=()=>{cfg.day=!cfg.day;store("ydcfg",cfg);sky();settings()};ui.lastChild.prepend(b)};
/* swipe up to bowl: meter timing and a straight swipe give accuracy */
let bs=null;
cv.addEventListener("pointerdown",e=>{bs=S.screen=="aim"?[e.clientX,e.clientY]:null});
cv.addEventListener("pointerup",e=>{if(!bs||!meter||S.screen!="aim")return;let dx=e.clientX-bs[0],dy=e.clientY-bs[1];bs=null;if(turned)[dx,dy]=[dy,-dx];if(dy>-50)return;
const k=meter.k,acc=(1-Math.abs(meterPos()-.5)*2)*(1-Math.min(.5,Math.abs(dx/dy)*.6));meter=null;S.screen="match";deliver(k,acc)});
/* run-up by bowler type, and a side camera after big moments */
const baseScene=scene;let moment=0,seen=null;
scene=function(now){baseScene(now);bigScreen();
if(B&&now<B.t){const t=1+(now-B.t)/900,len=B.spin?4:bowler().s=="Fast"?14:9;bowl.root.position.z=-11-(1-t)*len;
if(t>.72){const j=(t-.72)/.28;bowl.root.position.y=Math.sin(j*3.14)*(B.spin?.2:.7);bowl.arms[1].rotation.x=j*3.14}}
const ev=OUT||(H&&H.d>=330?H:null);
if(ev!==seen){seen=ev;moment=now}
if(ev&&now-moment>1100&&S.m){cam.position.set(15,5,OUT?4:-4);cam.lookAt(OUT?new THREE.Vector3(0,1,8):ball.position)}};
/* broadcast bar: batter and bowler figures, this over, over summary */
let card=null;
const baseResult=result;
result=function(){const m=S.m,bat=batter().n,bw=bowler().n,r=m.r,w=m.w;baseResult();
const st=m.st||(m.st={}),key=m.inn+":",a=st[key+"b"+bat]||(st[key+"b"+bat]=[0,0]),c=st[key+"w"+bw]||(st[key+"w"+bw]=[0,0,0]),got=m.r-r;
a[0]+=got;a[1]++;c[0]++;c[1]+=got;c[2]+=m.w-w;
if(m.b%6==1)m.over=[];(m.over||(m.over=[])).push(m.w>w?"W":got);
if(m.b%6==0)card={t:performance.now(),a:"OVER "+m.b/6+" puri · "+m.over.reduce((s,x)=>s+(+x||0),0)+" run",b:bw+"  "+c[2]+"/"+c[1]}};
const baseDraw=draw;
draw=function(now){baseDraw(now);const m=S.m;if(!m||!["match","aim"].includes(S.screen))return;
const st=m.st||{},key=m.inn+":",bat=(batter()||{}).n,bw=bowler().n,a=st[key+"b"+bat]||[0,0],c=st[key+"w"+bw]||[0,0,0];
if(!window.BOARD){g.textAlign="left";g.fillStyle="#0b1d51e6";g.fillRect(8,64,384,26);g.fillStyle="#fff";g.font="700 13px system-ui";g.fillText("🏏 "+bat+" "+a[0]+" ("+a[1]+")",16,82,180);
g.textAlign="right";g.fillText("🎯 "+bw+" "+c[2]+"/"+c[1]+" ("+Math.floor(c[0]/6)+"."+c[0]%6+")",384,82,180);
g.textAlign="center";if(m.target){g.fillStyle="#ffd24a";g.fillText(Math.max(0,m.target-m.r)+" run joie · "+(m.o*6-m.b)+" ball",200,106)}}
if(card&&now-card.t<3000){g.fillStyle="#000d";g.fillRect(60,250,280,64);g.fillStyle="#ffd24a";g.font="800 17px system-ui";g.fillText(card.a,200,275,260);g.fillStyle="#fff";g.font="14px system-ui";g.fillText(card.b,200,300,260)}};
sky();setField(cfg.field||0);

/* Real strokes (bat follows the swipe, hands stay on the handle) and a bowling action for each style */
const V=(x,y,z)=>new THREE.Vector3(x,y,z),DOWN=V(0,-1,0);
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k),mix=(a,b,k)=>a.clone().lerp(b,ease(k));
let stroke=null,lastH=null;
/* bat pose in ground space: blade direction and hand position for a swipe angle */
function strokePose(s,k){const D=V(Math.sin(s.a),0,-Math.cos(s.a)),cross=Math.abs(s.a)>.9&&Math.abs(s.a)<2.4,def=s.shot=="Defend";
const lift=[V(.25,.75,.85),V(.3,1.5,.25)];
const hit=def?[V(0,-1,-.2),V(0,1.12,-.55)]:cross?[V(D.x,-.3,-.35),V(D.x*.3,1.25,-.5)]:[V(D.x*.3,-1,D.z*.12),V(D.x*.25,1.08,-.45)];
const end=def?hit:[V(D.x,s.loft?1.1:.3,D.z),V(D.x*.5,s.loft?1.85:1.55,D.z*.45)];
const a=k<.4?lift:hit,b=k<.4?hit:end,t=k<.4?k/.4:(k-.4)/.6;
return[mix(a[0],b[0],t),mix(a[1],b[1],t)]}
function holdBat(dir,grip){const p=striker,back=p.root.quaternion.clone().invert(),d=dir.clone().normalize().applyQuaternion(back),h=grip.clone().applyQuaternion(back);
const y=d.clone().negate(),z=V(0,0,-1).addScaledVector(y,y.z);if(z.lengthSq()<.01)z.set(1,0,0).addScaledVector(y,-y.x);z.normalize();
const x=y.clone().cross(z);p.bat.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));p.bat.position.copy(h);
p.arms.forEach((arm,i)=>{const to=h.clone().addScaledVector(d,i?.12:.02).sub(arm.position),len=Math.hypot(to.x,to.y,to.z);arm.quaternion.setFromUnitVectors(DOWN,to.normalize());arm.scale.set(1,Math.max(.6,Math.min(1.25,len/.8)),1)})}
function batting(now){
if(B&&B.shot)stroke={sw:B.sw,a:B.ang||0,loft:B.loft,shot:B.shot,from:B};
else if(B&&S.m&&!userBat(S.m)&&now>=B.t&&(now-B.t)/B.dur>.86&&(!stroke||stroke.from!==B))stroke={sw:now,a:0,shot:"Drive",from:B};
if(H&&H!==lastH){lastH=H;if(S.m&&!userBat(S.m))stroke={sw:H.t-120,a:H.a,loft:H.h>60,shot:"Drive",from:null}}
if(B&&!B.shot&&stroke&&stroke.from!==B)stroke=null;
const running=H&&(H.n%2||H.n==2)&&now-H.t>450,r=striker.root;
if(stroke&&!running&&now-stroke.sw<1500){const k=Math.min(1,(now-stroke.sw)/340),a=Math.max(-1.7,Math.min(1.7,stroke.a));
r.rotation.y=-.5+(.5-a*.6)*ease(k);holdBat(...strokePose(stroke,k));
if(Math.abs(stroke.a)<1){r.position.x+=Math.sin(stroke.a)*.3*ease(k);striker.legs[0].rotation.x=ease(k)*.65}return}
if(running){holdBat(V(.2,-.8,-.6),V(.4,1.05,-.2));return}
const p=B?(now-B.t)/B.dur:0,lift=ease((p-.3)/.4);
holdBat(mix(V(.12,-1,.2),V(.25,.75,.85),lift),mix(V(.12,1.05,-.4),V(.3,1.5,.25),lift))}
/* run-up length, leap, arm slant, side-on turn and follow-through for each bowler type */
const ACTION={Fast:{run:15,leap:.75,slant:.1,side:1.25,bend:.75,x:-1},Swing:{run:11,leap:.45,slant:.2,side:1.4,bend:.5,x:-1},Medium:{run:8,leap:.3,slant:.3,side:.9,bend:.4,x:-1.1},"Off spin":{run:3.5,leap:.18,slant:-.05,side:1,bend:.3,x:-1.5},"Leg spin":{run:3.5,leap:.12,slant:.85,side:.8,bend:.25,x:-1.7}};
function bowling(now){const r=bowl.root;r.rotation.x=0;if(!B)return;
const a=ACTION[bowler().s]||ACTION.Medium,t=now-B.t,arm=bowl.arms[1],other=bowl.arms[0];
if(t<0){const u=1+t/900,stride=ease((u-.62)/.38),step=Math.sin(now/(a.run>6?75:125));
r.position.set(a.x+(-1-a.x)*u,Math.sin(Math.max(0,(u-.66)/.34)*3.14)*a.leap,-11-(1-u)*a.run);
r.rotation.y=Math.PI-a.side*stride;
arm.rotation.set(u<.66?-step*.8:-ease((u-.66)/.34)*3.14,0,a.slant*stride);
other.rotation.set(u<.66?step*.8:2.9*(1-ease((u-.86)/.14)),0,0);
bowl.legs.forEach((l,i)=>l.rotation.x=u<.66?Math.sin(now/(a.run>6?90:150)+i*3.14)*(a.run>6?.9:.45):(i?-.7:.8)*stride);
r.updateMatrixWorld(true);ball.position.copy(arm.localToWorld(V(0,-.85,0)))}
else{const f=ease(t/320);r.position.set(-1-f*.35,0,-11+Math.min(1.6,t/300));r.rotation.y=Math.PI-a.side*(1-f)+f*.35;r.rotation.x=a.bend*Math.sin(Math.min(1,t/900)*3.14);
arm.rotation.set(-3.14-f*3.4,0,a.slant*(1-f));other.rotation.set(-f*1.1,0,0);bowl.legs.forEach((l,i)=>l.rotation.x=(i?-.7:.8)*(1-f))}}
const strokeScene=scene;
scene=function(now){strokeScene(now);bowling(now);if(S.m&&S.screen!="home")batting(now);else{striker.bat.position.set(.25,1.25,-.25);striker.arms.forEach(a=>a.scale.set(1,1,1))}};

/* PBR materials, soft shadows, HDR light, wet-pitch reflection, fog shafts, particles, colour grading.
   Low = all off, Medium = all but the reflection, High = everything. */
(()=>{
const Q=()=>cfg.quality,swaps=[];
sc.traverse(o=>{const m=o.material;if(!o.isMesh||!m||!m.isMeshLambertMaterial)return;const ground=Math.abs(o.rotation.x+Math.PI/2)<.01;
const s=new THREE.MeshStandardMaterial({side:m.side,roughness:ground?.95:o===ball?.3:.65,metalness:0,envMapIntensity:ground?.25:.6});s.color=m.color;/* same Color, so team colours still apply */
swaps.push([o,m,s]);o.receiveShadow=ground;o.castShadow=!ground});
function envMap(day){const e=new THREE.Scene();e.add(new THREE.Mesh(new THREE.SphereGeometry(50,16,12),new THREE.MeshBasicMaterial({color:day?"#9cc6ee":"#141f42",side:THREE.BackSide})));
for(let i=0;i<4;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(9,6),new THREE.MeshBasicMaterial({color:"#fff6e0"}));l.material.color.multiplyScalar(day?3:7);const a=i*1.571+.785;l.position.set(Math.cos(a)*34,24,Math.sin(a)*34);l.lookAt(0,0,0);e.add(l)}
const p=new THREE.PMREMGenerator(R),t=p.fromScene(e,.04).texture;p.dispose();return t}
const envs=[];
R.shadowMap.type=THREE.PCFSoftShadowMap;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:90});sun.shadow.camera.updateProjectionMatrix();
/* wet pitch: draw the scene from a mirrored camera into a texture */
const rt=new THREE.WebGLRenderTarget(384,216),mir=new THREE.PerspectiveCamera(),size=new THREE.Vector2(),dir=new THREE.Vector3();
const wet=new THREE.Mesh(new THREE.PlaneGeometry(4,24),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tex:{value:rt.texture},res:{value:size}},
vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
fragmentShader:"uniform sampler2D tex;uniform vec2 res;void main(){vec2 u=gl_FragCoord.xy/res;gl_FragColor=vec4(texture2D(tex,vec2(u.x,1.-u.y)).rgb,.2);}"}));
wet.rotation.x=-Math.PI/2;wet.position.set(0,.05,-1.5);sc.add(wet);
/* floodlight shafts and low mist */
const beams=[[-48,-48],[48,-48],[-48,48],[48,48]].map(([x,z])=>{const geo=new THREE.CylinderGeometry(.8,9,40,16,1,true);geo.translate(0,-20,0);
const b=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:"#bcd2ff",transparent:true,opacity:.055,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
b.position.set(x,31,z);b.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),new THREE.Vector3(-x*.7,-31,-z*.7).normalize());sc.add(b);return b});
const puff=label(64,64,x=>{const r=x.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)");r.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=r;x.fillRect(0,0,64,64)});
const mist=Array.from({length:14},(_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puff.t,color:"#9db4e8",transparent:true,opacity:.08,depthWrite:false})),a=i/14*6.283;s.position.set(Math.cos(a)*40,2,Math.sin(a)*40);s.scale.set(24,7,1);sc.add(s);return s});
/* particles: dust, grass, bat sparks, fireworks */
const N=360,pos=new Float32Array(N*3).fill(-99),col=new Float32Array(N*3),parts=Array.from({length:N},()=>({l:0,x:0,y:0,z:0,u:0,v:0,w:0,g:9})),pg=new THREE.BufferGeometry(),tint=new THREE.Color();
pg.setAttribute("position",new THREE.BufferAttribute(pos,3));pg.setAttribute("color",new THREE.BufferAttribute(col,3));
const pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.16,map:puff.t,vertexColors:true,transparent:true,depthWrite:false}));pts.frustumCulled=false;sc.add(pts);
let next_=0;function burst(x,y,z,color,n,speed,up,g){if(Q()==0)n=n/3|0;for(let i=0;i<n;i++){const k=next_++%N,p=parts[k],a=Math.random()*6.283,s=Math.random()*speed;
Object.assign(p,{l:.5+Math.random()*.8,x,y,z,u:Math.cos(a)*s,v:Math.random()*up,w:Math.sin(a)*s,g});tint.set(color||"hsl("+rnd(360)+",90%,60%)");col.set([tint.r,tint.g,tint.b],k*3)}pg.attributes.color.needsUpdate=true}
function step(dt){parts.forEach((p,k)=>{if(p.l<=0){pos[k*3+1]=-99;return}p.l-=dt;p.v-=p.g*dt;p.x+=p.u*dt;p.y=Math.max(.04,p.y+p.v*dt);p.z+=p.w*dt;pos[k*3]=p.x;pos[k*3+1]=p.y;pos[k*3+2]=p.z});pg.attributes.position.needsUpdate=true}
let prev=0,bounced=null,seenH=null,seenO=null,boom=0,until=0;
const fxScene=scene;scene=function(now){fxScene(now);const dt=Math.min(.05,(now-prev)/1000||0);prev=now;
if(B&&bounced!==B&&(now-B.t)/B.dur>=B.len){bounced=B;burst(ball.position.x,.1,ball.position.z,"#d9bd8a",26,1.6,2,9)}
if(H&&H!==seenH){seenH=H;burst(0,1,8,"#ffe9a8",18,3,3,9);if(H.h>150)until=now+2200}
if(OUT&&OUT!==seenO){seenO=OUT;if(OUT.k=="BOWLED!"){burst(0,.6,9,"#ffd75e",30,2.5,4,9);burst(0,.1,9,"#d9bd8a",30,2,2,9)}}
if(now<until&&now>boom){boom=now+280;burst(rnd(30)-15,10+rnd(6),-25-rnd(10),null,60,6,5,4)}
step(dt)};
/* apply the chosen graphics level */
function apply(){const q=Q(),on=q>0,day=!!cfg.day?1:0;
swaps.forEach(([o,lam,pbr])=>{o.material=on?pbr:lam});
R.shadowMap.enabled=on;sun.castShadow=on;const res=q>1?2048:1024;if(sun.shadow.mapSize.x!==res){sun.shadow.mapSize.set(res,res);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
R.toneMapping=on?THREE.ACESFilmicToneMapping:THREE.NoToneMapping;R.toneMappingExposure=day?1.1:1.25;
try{sc.environment=on?(envs[day]||(envs[day]=envMap(day))):null}catch(e){sc.environment=null}
if(hemi)hemi.intensity=on?(day?.65:.45):(day?.95:.7);
sc.traverse(o=>{if(o.material)o.material.needsUpdate=true});
beams.forEach(b=>b.visible=on&&!day);mist.forEach(m=>m.visible=on&&!day);wet.visible=q>1;
$("t").style.filter=on?"contrast(1.08) saturate(1.18) brightness(1.02)":"none";vig.style.display=on?"block":"none"}
const vig=document.createElement("div");vig.style.cssText="position:absolute;inset:0;pointer-events:none;border-radius:14px;background:radial-gradient(ellipse at 50% 45%,transparent 55%,rgba(0,6,25,.45)),linear-gradient(rgba(20,60,160,.07),rgba(255,150,40,.07))";
$("stage").insertBefore?.(vig,$("c"));
const draw3d=R.render.bind(R);R.render=function(s,c){if(wet.visible){R.getDrawingBufferSize(size);mir.copy(c);mir.position.set(c.position.x,-c.position.y,c.position.z);c.getWorldDirection(dir);dir.y*=-1;mir.lookAt(dir.add(mir.position));
wet.visible=false;pts.visible=false;R.setRenderTarget(rt);draw3d(s,mir);R.setRenderTarget(null);wet.visible=true;pts.visible=true}draw3d(s,c)};
const baseApply=applyCfg;applyCfg=function(){baseApply();apply()};
const baseSky=sky;sky=function(){baseSky();apply()};
apply()})();

/* Hindi commentary in the phone's Hindi voice; Gujarati (own recorded clips) stays selectable */
(()=>{
if(cfg.lang===undefined)cfg.lang=1;
const HI={6:["{n} का गगनचुंबी छक्का!","क्या मारा है! गेंद सीधे दर्शकों के बीच!","ये गई गेंद स्टेडियम के पार! छह रन!","{n} ने पूरी ताकत झोंक दी, शानदार सिक्सर!"],
4:["{n} का खूबसूरत चौका!","गैप मिला और गेंद सीमा रेखा के पार!","क्या टाइमिंग है! चार रन!","फील्डर देखता रह गया, चौका!"],
2:["अच्छी दौड़, दो रन पूरे।","तेज़ भागे और दो रन ले लिए।"],1:["एक रन, स्ट्राइक बदल गई।","हल्के हाथ से खेलकर एक रन।"],
0:["कोई रन नहीं।","बढ़िया गेंद, डॉट बॉल!","बल्लेबाज़ बीट हो गए।","सीधे फील्डर के पास, रन का मौका नहीं।"],
"BOWLED!":["क्लीन बोल्ड! स्टंप्स बिखर गए!","क्या गेंद थी! गिल्लियां उड़ गईं!"],"CATCH OUT!":["हवा में गेंद... और कैच! आउट!","बड़ा शॉट खेलने गए और लपक लिए गए!"],"LBW!":["ज़ोरदार अपील... और अंपायर की उंगली उठी! एल बी डब्ल्यू!","पैड पर लगी, प्लंब आउट!"]};
let last="";
const gujSay=say;
say=function(k){if(!cfg.lang)return gujSay(k);
const list=(HI[k]||HI[1]).filter(t=>t!==last),p=batter();let t=list[rnd(list.length)];last=t;t=t.replace("{n}",(p&&p.n)||"बल्लेबाज़");
if(!mute)try{stopVoice();const v=speechSynthesis.getVoices().find(v=>/^hi/i.test(v.lang)),u=new SpeechSynthesisUtterance(t);u.lang="hi-IN";if(v)u.voice=v;u.rate=1.08;u.pitch=k==6||k==4||/!$/.test(k)?1.2:1;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}
return t};
const s0=settings;
settings=function(){s0();const b=document.createElement("button");b.textContent="🗣️ Commentary: "+(cfg.lang?"Hindi":"Gujarati");b.onclick=()=>{cfg.lang=cfg.lang?0:1;store("ydcfg",cfg);settings()};ui.lastChild.prepend(b)};
})();

/* lag fix: start on Low once, no stacked ground discs, fewer small meshes, resolution follows the frame rate */
(()=>{
sc.traverse(o=>{const q=o.isMesh&&o.geometry&&o.geometry.type==="CircleGeometry"&&o.geometry.parameters;if(q&&q.radius>5)o.geometry=new THREE.RingGeometry(q.radius-5,q.radius,48)});
const small=[];[striker,runner,bowl,keeper,...field].forEach(p=>p.root.traverse(o=>{const q=o.isMesh&&o.geometry&&o.geometry.parameters;if(q&&(q.radius===.14||q.height===.022))small.push(o)}));
let scale=.75;
const set=()=>{const low=cfg.quality==0;small.forEach(o=>o.visible=!low);R.setPixelRatio(low?scale:[.75,.9,1.1][cfg.quality])};
const prevApply=applyCfg;applyCfg=function(){prevApply();set()};
let t0=0,sum=0,n=0;const prevScene=scene;
scene=function(now){prevScene(now);const d=now-t0;t0=now;if(cfg.quality!=0||d<=0||d>200)return;sum+=d;if(++n<60)return;
const avg=sum/n;sum=n=0;const next=avg>26?Math.max(.45,scale-.1):avg<18?Math.min(.75,scale+.05):scale;if(next!==scale){scale=next;R.setPixelRatio(scale)}};
if(!cfg.lagfix){cfg.lagfix=1;cfg.quality=0}
applyCfg()})();
