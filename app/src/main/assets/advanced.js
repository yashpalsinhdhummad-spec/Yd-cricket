/* inverse kinematics, GPU instancing, PBR for the added parts, Magnus effect and depth of field */
(()=>{
const men=[striker,runner,bowl,keeper,...field],UP=V(0,1,0);
const Q=()=>cfg.quality||0;
/* ---------- two-bone inverse kinematics ---------- */
function solve(root,end,L,pole){const to=end.clone().sub(root),n=Math.hypot(to.x,to.y,to.z)||1,bend=Math.sqrt(Math.max(0,L*L-n*n/4)),u=to.clone().multiplyScalar(1/n),p=pole.clone();
p.addScaledVector(u,-p.dot(u)).normalize();return root.clone().lerp(end,.5).addScaledVector(p,bend)}
const span=(o,a,b)=>{const d=b.clone().sub(a),n=Math.hypot(d.x,d.y,d.z)||1;o.position.copy(a);o.scale.set(1,n,1);o.quaternion.setFromUnitVectors(DOWN,d.normalize())};
const limb=(root,r0,r1,m)=>{const g=new THREE.CylinderGeometry(r0,r1,1,8);g.translate(0,-.5,0);const o=new THREE.Mesh(g,m);root.add(o);return o};
const part=(root,geo,m)=>{const o=new THREE.Mesh(geo,m);root.add(o);return o};
const colored=(from,c)=>{const m=new THREE.MeshLambertMaterial({color:c||"#ffffff"});if(from&&from.color)m.color=from.color;return m};
const L=.52,AL=.46;
const rig=men.map((p,i)=>{const src=p.legs[0].children&&p.legs[0].children[0],white=colored(src&&src.material,"#e9edf5"),shoe=colored(null,"#20232b"),padded=i<2||i==3,head=Array.from(p.root.children||[]);
p.legs.forEach(l=>Array.from(l.children||[]).forEach(c=>c.visible=false));
const legs=[0,1].map(n=>({thigh:limb(p.root,.15,.125,white),shin:limb(p.root,.12,.095,white),knee:part(p.root,new THREE.SphereGeometry(.125,8,8),white),foot:part(p.root,new THREE.BoxGeometry(.22,.13,.36),shoe),pad:padded?part(p.root,new THREE.BoxGeometry(.25,.6,.12),colored(null,"#f7f7f2")):null}));
let skin=null;head.forEach(o=>{const q=o.geometry&&o.geometry.parameters;if(q&&q.radius===.23)skin=o.material});
const arms=[-1,1].map(side=>({side,up:limb(p.root,.11,.088,p.shirt),fore:limb(p.root,.085,.062,colored(skin,"#b98058")),elbow:part(p.root,new THREE.SphereGeometry(.09,8,8),p.shirt),hand:part(p.root,new THREE.SphereGeometry(i==3?.16:.11,8,8),colored(null,i==3?"#f5f5f5":"#b98058"))}));
arms.forEach(a=>[a.up,a.fore,a.elbow,a.hand].forEach(o=>o.visible=false));
return{p,i,legs,arms,reaching:false}});
function pose(now){const playing=S.screen!="home";
rig.forEach(r=>{const p=r.p,root=p.root,sy=(root.scale&&root.scale.y)||1;
/* bend the knees: drop the hips, keep the feet on the grass */
const moving=Math.abs(p.legs[0].rotation.x||0)>.05,crouch=!playing?0:r.i==0?.09:r.i==3?0:r.i>3&&!moving?.07:.03;
root.position.y-=crouch*sy;
const floor=Math.min(.6,(.065*sy-root.position.y)/sy);
p.legs.forEach((hip,n)=>{const l=r.legs[n],h=V(n?.2:-.2,1,0),rx=hip.rotation.x||0,rz=hip.rotation.z||0;
const foot=V(h.x+Math.sin(rz)*.98,1-Math.cos(rx)*Math.cos(rz)*.98,-Math.sin(rx)*.98);
if(moving&&rx<0)foot.y+=-rx*.35;if(foot.y<floor)foot.y=floor;
const knee=solve(h,foot,L,V(0,0,-1));span(l.thigh,h,knee);span(l.shin,knee,foot);l.knee.position.copy(knee);l.foot.position.set(foot.x,foot.y,foot.z-.07);
if(l.pad){l.pad.position.copy(knee).lerp(foot,.45);l.pad.position.z-=.11;l.pad.quaternion.setFromUnitVectors(DOWN,foot.clone().sub(knee).normalize())}})});
/* keeper and fielders put both hands to the ball */
rig.forEach(r=>{if(r.i<3)return;const root=r.p.root;let on=false,t=null;
if(playing&&ball.position.y>-1){root.updateMatrixWorld(true);t=root.worldToLocal(ball.position.clone());on=Math.hypot(t.x,t.y-1.3,t.z)<2.3&&t.z<.6}
if(on!==r.reaching){r.reaching=on;r.p.arms.forEach(a=>a.visible=!on);r.arms.forEach(a=>[a.up,a.fore,a.elbow,a.hand].forEach(o=>o.visible=on))}
if(!on)return;
r.arms.forEach(a=>{const s=V(a.side*.38,1.72,0),w=t.clone().add(V(a.side*.09,0,0)),to=w.clone().sub(s),n=Math.hypot(to.x,to.y,to.z)||1;if(n>AL*1.98)w.copy(s).addScaledVector(to,AL*1.98/n);
const e=solve(s,w,AL,V(a.side,-.6,.4));span(a.up,s,e);span(a.fore,e,w);a.elbow.position.copy(e);a.hand.position.copy(w)})})}
/* ---------- PBR on the parts added after gfx.js loaded ---------- */
const std=new Map();let level=-1;
function materials(){if(level===Q())return;level=Q();men.forEach(p=>p.root.traverse(o=>{if(!o.isMesh)return;const lam=o.userData.lam||(o.material&&o.material.isMeshLambertMaterial?o.material:null);if(!lam)return;o.userData.lam=lam;
if(!level){o.material=lam;return}let s=std.get(lam);if(!s){s=new THREE.MeshStandardMaterial({roughness:.7,metalness:0,envMapIntensity:.55});s.color=lam.color;std.set(lam,s)}o.material=s;o.castShadow=true}))}
/* ---------- GPU instancing: a crowd of thousands in two draw calls ---------- */
const MAX=4200,TIERS={ahd:[[2,9,51,60],[10.4,16,61,72]],mum:[[2,7.6,51,59],[9,14,59.5,68]],kol:[[2,8.5,51,61],[9.4,13,61.5,68]],jai:[[2,9.5,51,62]],std:[[2,15,51,68]]},HOME={0:"ahd",1:"mum",4:"kol",6:"jai"};
const bodies=new THREE.InstancedMesh(new THREE.BoxGeometry(.55,.7,.35),new THREE.MeshLambertMaterial({color:"#ffffff"}),MAX),heads=new THREE.InstancedMesh(new THREE.SphereGeometry(.2,6,5),new THREE.MeshLambertMaterial({color:"#ffffff"}),MAX);
bodies.frustumCulled=heads.frustumCulled=false;sc.add(bodies);sc.add(heads);
const tint=new THREE.Color(),dummy=new THREE.Object3D(),SKINS=["#8d5a3b","#a86f4a","#c08a62","#6f452d","#d3a27a"];
for(let i=0;i<MAX;i++){tint.setHSL(Math.random(),.65,.4+Math.random()*.3);bodies.setColorAt(i,tint);tint.set(SKINS[i%5]);heads.setColorAt(i,tint)}
let seated="";
function seat(){const id=cfg.venue&&cfg.venue!="auto"?cfg.venue:HOME[S.team]||"std";if(id===seated)return;seated=id;const t=TIERS[id]||TIERS.std,weight=t.map(a=>a[1]-a[0]),all=weight.reduce((s,x)=>s+x,0);
for(let i=0;i<MAX;i++){let pick=Math.random()*all,k=0;while(k<t.length-1&&pick>weight[k])pick-=weight[k++];const[y0,y1,r0,r1]=t[k],rows=Math.max(3,Math.round((y1-y0)/.9)),h=(Math.floor(Math.random()*rows)+.3)/rows,a=Math.random()*6.283,r=r0+(r1-r0)*h-.45,y=y0+(y1-y0)*h;
dummy.position.set(Math.sin(a)*r,y+.35,Math.cos(a)*r);dummy.rotation.set(0,a,0);dummy.updateMatrix();bodies.setMatrixAt(i,dummy.matrix);dummy.position.y=y+.9;dummy.updateMatrix();heads.setMatrixAt(i,dummy.matrix)}
bodies.instanceMatrix.needsUpdate=heads.instanceMatrix.needsUpdate=true}
function crowd(now){seat();sc.children.forEach&&sc.children.forEach(o=>{if(o.isPoints&&o.material.size===1.3)o.visible=false});
bodies.count=heads.count=[1400,2600,MAX][Q()];const party=(H&&H.d>=330)||OUT,up=party?Math.abs(Math.sin(now/130))*.35:0;bodies.position.y=heads.position.y=up}
/* ---------- Magnus effect: a spinning ball swings, drifts and dips ---------- */
/* side: sideways force from spin axis x velocity, dip: top spin pulls down, back spin holds it up */
const SPIN={Fast:{side:.2,dip:-.12,rate:.9},Swing:{side:.75,dip:-.08,rate:.7},Medium:{side:.35,dip:-.05,rate:.6},"Off spin":{side:-.6,dip:.45,rate:1.6},"Leg spin":{side:.75,dip:.55,rate:1.8}};
const seam=new THREE.Mesh(new THREE.TorusGeometry(.142,.012,4,24),new THREE.MeshBasicMaterial({color:"#fff6e0"}));ball.add(seam);
const N=16,pts=new Float32Array(N*3),tg=new THREE.BufferGeometry();tg.setAttribute("position",new THREE.BufferAttribute(pts,3));
const trail=new THREE.Line(tg,new THREE.LineBasicMaterial({color:"#ffd7a0",transparent:true,opacity:.55}));trail.frustumCulled=false;trail.visible=false;sc.add(trail);
let flying=false;
function magnus(now){let air=false;
if(B&&now>=B.t){const s=SPIN[bowler().s]||SPIN.Medium,q=Math.min((now-B.t)/B.dur,1.1),u=Math.min(1,q/B.len),dir=B.swing<0?-1:1;
/* force grows with flight time, so the movement is late; the pitching spot stays the same */
const late=u*u*(1-u)*6.75;ball.position.x+=(Math.abs(s.side)*(s.side<0?-1:dir))*late;ball.position.y=Math.max(.15,ball.position.y-s.dip*late);ball.rotation.x+=s.rate*.25;ball.rotation.y+=s.side*.3;air=true}
else if(H&&!H.c&&now-H.t<1200){const q=(now-H.t)/1200,a=H.a||0,arc=Math.sin(q*Math.PI),curl=Math.max(-1,Math.min(1,a))*(H.h>60?3:1.2);
ball.position.x+=Math.cos(a)*curl*arc*q;ball.position.z+=Math.sin(a)*curl*arc*q;ball.rotation.x-=.35;ball.rotation.z+=curl*.1;air=true}
if(air){const b=ball.position;if(!flying)for(let i=0;i<N;i++)pts.set([b.x,b.y,b.z],i*3);else{pts.copyWithin(3,0,(N-1)*3);pts.set([b.x,b.y,b.z],0)}tg.attributes.position.needsUpdate=true}
flying=air;trail.visible=air}
/* ---------- depth of field ---------- */
if(cfg.dof===undefined)cfg.dof=0;
const DOF=["Auto","On","Off"],size=new THREE.Vector2(),flat_=new THREE.Scene(),ortho=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const rt=new THREE.WebGLRenderTarget(4,4);rt.depthTexture=new THREE.DepthTexture(4,4);rt.depthTexture.type=THREE.UnsignedIntType;
const lens=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tex:{value:rt.texture},depth:{value:rt.depthTexture},px:{value:new THREE.Vector2()},focus:{value:8},near:{value:.1},far:{value:400},power:{value:5}},
vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
fragmentShader:`uniform sampler2D tex,depth;uniform vec2 px;uniform float focus,near,far,power;varying vec2 v;
float dist(vec2 u){float z=texture2D(depth,u).x*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
float coc(float d){return clamp((abs(d-focus)-focus*.3-3.)/(focus*1.6),0.,1.);}
void main(){float d=dist(v),c=coc(d);vec3 sum=texture2D(tex,v).rgb;float total=1.;
if(c>.04){for(int i=1;i<=14;i++){float a=float(i)*2.39996,r=sqrt(float(i)/14.)*power*c;vec2 u=v+vec2(cos(a),sin(a))*r*px;float other=dist(u),w=other<d-1.?coc(other):1.;sum+=texture2D(tex,u).rgb*w;total+=w;}}
gl_FragColor=vec4(sum/total,1.);}`});
flat_.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),lens));
let target=null;const setTarget=R.setRenderTarget.bind(R);R.setRenderTarget=(t,...rest)=>setTarget(t||target,...rest);
const can=!!(R.capabilities&&(R.capabilities.isWebGL2||R.extensions.get("WEBGL_depth_texture")));
const render=R.render.bind(R);let focus=12;
R.render=function(s,c){const moment=OUT||(H&&H.d>=330),on=can&&s===sc&&S.screen!="home"&&(cfg.dof==1||cfg.dof==0&&(Q()>0||!!moment));
if(!on){render(s,c);return}
R.getDrawingBufferSize(size);const w=Math.max(4,size.x|0),h=Math.max(4,size.y|0);if(rt.width!==w||rt.height!==h)rt.setSize(w,h);
const at=ball.position.y>-1&&(H||OUT)?ball.position:striker.root.position;focus+=(c.position.distanceTo(at)-focus)*.15;
lens.uniforms.focus.value=focus;lens.uniforms.px.value.set(1/w,1/h);lens.uniforms.power.value=h/(moment?60:100);
target=rt;setTarget(rt);render(s,c);target=null;setTarget(null);render(flat_,ortho)};
const s0=settings;
settings=function(){s0();const b=document.createElement("button");b.textContent="📷 Depth of Field: "+DOF[cfg.dof];b.onclick=()=>{cfg.dof=(cfg.dof+1)%3;store("ydcfg",cfg);settings()};ui.lastChild.prepend(b)};
const prev=scene;scene=function(now){prev(now);pose(now);magnus(now);crowd(now);materials()};
})();
