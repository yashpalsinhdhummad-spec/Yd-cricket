/* Unofficial fan squads (names as sent by the owner), own badges, 16:9 landscape */
/* each team: batters & keepers | all-rounders | bowlers */
const SQ=[
["GT","Gujarat Titans","Shubman Gill,Jos Buttler,Glenn Phillips,Anuj Rawat,Kumar Kushagra,Tom Banton","Washington Sundar,Sai Sudharsan,Nishant Sindhu,Arshad Khan,Sai Kishore,Jayant Yadav,Shahrukh Khan,Jason Holder","Kagiso Rabada,Mohammed Siraj,Rashid Khan,Prasidh Krishna,Manav Suthar,Gurnoor Brar,Ishant Sharma,Ashok Sharma,Rahul Tewatia,Luke Wood,Prithvi Raj"],
["MI","Mumbai Indians","Rohit Sharma,Quinton de Kock,Suryakumar Yadav,Tilak Varma,Ryan Rickelton,Naman Dhir,Sherfane Rutherford","Will Jacks,Shardul Thakur,Sam Curran,Raj Angad Bawa,Corbin Bosch,Shahbaz Ahmed","Jasprit Bumrah,Arshdeep Singh,Mitchell Santner,Ashwani Kumar,Raghu Sharma"],
["CSK","Chennai Super Kings","Ruturaj Gaikwad,Sanju Samson,Ayush Mhatre,Dewald Brevis,Urvil Patel,Kartik Sharma,Sarfaraz Khan","Shivam Dube,Jamie Overton,Jack Edwards,Nitish Rana,Prashant Veer,Ramakrishna Ghosh","Noor Ahmad,Anshul Kamboj,Avesh Khan,Rahul Chahar,Gurjapneet Singh,Shreyas Gopal,Mukesh Choudhary,Akeal Hosein,Nathan Smith,Tushar Deshpande,Samant Jakhar,Daksh Kamra"],
["RCB","Royal Challengers Bengaluru","Virat Kohli,Phil Salt,Rajat Patidar,Devdutt Padikkal,Tim David,Jitesh Sharma,Jordan Cox","Venkatesh Iyer,Krunal Pandya,Tom Curran,Romario Shepherd,Kanishk Chouhan,Manvanth Kumar","Josh Hazlewood,Bhuvneshwar Kumar,Yash Dayal,Suyash Sharma,Rasikh Salam Dar,Jacob Duffy,Nuwan Thushara,Abhinandan Singh,Vicky Ostwal,Badal Rawat,Pratyush Kumar"],
["KKR","Kolkata Knight Riders","Ajinkya Rahane,Rinku Singh,A Raghuvanshi,Manish Pandey,Rovman Powell","Sunil Narine,Ramandeep Singh,Anukul Roy","Harshit Rana,Varun Chakravarthy,Vaibhav Arora,Umran Malik"],
["DC","Delhi Capitals","KL Rahul,Tristan Stubbs,Karun Nair,Abishek Porel,Sameer Rizvi","Axar Patel,Ashutosh Sharma,Vipraj Nigam,Madhav Tiwari,Nitish Rana,Ajay Mandal","Mitchell Starc,Kuldeep Yadav,T Natarajan,Mukesh Kumar,D Chameera,Tripurana Vijay"],
["RR","Rajasthan Royals","Yashasvi Jaiswal,Vaibhav Sooryavanshi,Dhruv Jurel,Shubham Dubey,Lhuan-dre Pretorius,K Himateja,Aman Rao Perala,Donovan Ferreira","Riyan Parag,Ravindra Jadeja,Dasun Shanaka,James Coles,Pukhraj Mann","Jofra Archer,Ravi Bishnoi,Sandeep Sharma,Mohammed Shami,Nandre Burger,Nahid Rana,M Siddharth,Brijesh Sharma,Yash Raj Punja,Sushant Mishra,Vikalp Tiwari,JJ Basson"],
["SRH","Sunrisers Hyderabad","Ishan Kishan,Abhinav Manohar,Aniket Verma,Atharva Taide,Sachin Baby","Kamindu Mendis,Harshal Patel,Brydon Carse","Mohammad Shami,Adam Zampa,Jaydev Unadkat,Eshan Malinga,Rahul Chahar,Zeeshan Ansari,Simarjeet Singh"],
["PBKS","Punjab Kings","Shreyas Iyer,Priyansh Arya,Prabhsimran Singh,Shashank Singh,Vishnu Vinod,Harnoor Singh,Musheer Khan","Hardik Pandya,Marcus Stoinis,Marco Jansen,Azmatullah Omarzai,Cooper Connolly,Suryansh Shedge","Yuzvendra Chahal,Xavier Bartlett,Harpreet Brar,Vijaykumar Vyshak,Ben Dwarshuis,Yash Thakur"],
["LSG","Lucknow Super Giants","Nicholas Pooran,Aiden Markram,Mitch Marsh,Josh Inglis,Himmat Singh,Akshat Raghuwanshi,Mukul Choudhary","Ayush Badoni,Abdul Samad,Sam Curran,Shahbaz Ahmed,Arjun Tendulkar","Mayank Yadav,Mohsin Khan,Kuldeep Yadav,Digvesh Singh Rathi,Akash Singh,Prince Yadav"]];
const LEG="Rashid Khan,Kuldeep Yadav,Yuzvendra Chahal,Suyash Sharma,Adam Zampa,Ravi Bishnoi,Varun Chakravarthy,Rahul Chahar,Zeeshan Ansari,Shreyas Gopal,Noor Ahmad,Vipraj Nigam,Digvesh Singh Rathi,Raghu Sharma,Yash Raj Punja";
const OFF="Washington Sundar,Sai Kishore,Jayant Yadav,Manav Suthar,Krunal Pandya,Axar Patel,Sunil Narine,Anukul Roy,Harpreet Brar,Akeal Hosein,Mitchell Santner,Ravindra Jadeja,Shahbaz Ahmed,Vicky Ostwal,Kamindu Mendis,Will Jacks,M Siddharth";
const SQUADS=SQ.map(([,,...g],t)=>g.flatMap((list,gi)=>list.split(",").map((n,i)=>{const h=Math.max(0,8-i),r=["Bat","All","Bowl"][gi];return{n,r,bat:gi==0?74+h*2+(t+i)%4:gi==1?68+h*2:35+(i*7)%25,bowl:gi==2?74+h*2+(t+i)%4:gi==1?66+h*2:30+(i*5)%20,s:LEG.split(",").includes(n)?"Leg spin":OFF.split(",").includes(n)?"Off spin":["Fast","Swing","Medium"][(t+i)%3]}})));
SQ.forEach((x,i)=>TEAMS[i][0]=x[1]);
function defaultXI(t){const all=SQUADS[t],of=r=>all.map((p,i)=>[p,i]).filter(x=>x[0].r==r).map(x=>x[1]);const xi=[...of("Bat").slice(0,5),...of("All").slice(0,2),...of("Bowl").slice(0,4)];for(let i=0;xi.length<11;i++)if(!xi.includes(i))xi.push(i);return xi}
const XI=store("ydxi")||{};
const otherPlayer=player;
player=function(id){if(id>=110)return otherPlayer(id);const t=Math.floor(id/11),xi=XI[t]||defaultXI(t);return Object.assign({id},SQUADS[t][xi[id%11]])};
/* drop a saved auction squad made with the old made-up names */
if(!store("ydipl")){S.squad=null;keep();store("ydipl",1)}

const internationalView=squadView;
squadView=function(t){if(t>=LEAGUE)return internationalView(t);const xi=XI[t]||defaultXI(t);
view(SQ[t][0]+" XI","Player dabavi badlo","",[...xi.map((pi,slot)=>{const p=SQUADS[t][pi];return[(slot+1)+". "+p.n+"  ·  "+p.r,()=>swap(t,slot)]}),["← Pachha",home]],"one menu")};
function swap(t,slot){const xi=[...(XI[t]||defaultXI(t))];view("BENCH","Koni jagya e?","",[...SQUADS[t].map((p,i)=>[p,i]).filter(x=>!xi.includes(x[1])).map(([p,i])=>[p.n+"  ·  "+p.r,()=>{xi[slot]=i;XI[t]=xi;store("ydxi",XI);if(S.squad&&S.squad.team==t){S.squad=null;keep()}squadView(t)}]),["← Pachha",()=>squadView(t)]],"one menu")}

/* own badges: team colour + short name */
const basePanel=panel;
panel=function(html,btns,cls){basePanel(html,btns,cls);
ui.className=S.screen=="match"&&S.m&&userBat(S.m)?"play":S.screen=="aim"||S.screen=="match"?"bottom":"menu";
for(const b of ui.querySelectorAll("button")){const i=SQ.findIndex(x=>x[1]==b.textContent);if(i<0)continue;const s=document.createElement("span");s.className="badge";s.textContent=SQ[i][0];s.style.background=TEAMS[i][1];b.prepend(s)}};

/* 16:9, turned sideways when the phone is held upright */
const css=document.createElement("style");
css.textContent=`body{overflow:hidden}
main{position:fixed;left:50%;top:50%;margin:0;padding:0;max-width:none}
#stage,#stage canvas{width:100%;height:100%;aspect-ratio:auto;border-radius:0}
#ui{position:absolute;padding:6px;overflow:auto;-webkit-overflow-scrolling:touch}
#ui:empty{display:none}
#ui.menu{top:0;right:0;bottom:0;width:48%;background:#060b18d9}
#ui.play{top:4px;right:4px;width:auto}#ui.play p,#ui.play h2{display:none}#ui.play .row{display:flex;margin:0}#ui.play button{padding:8px 10px;font-size:12px}
#ui.bottom{left:15%;right:15%;bottom:4px}#ui.bottom p{font-size:12px;margin:2px;text-shadow:0 1px 3px #000}#ui.bottom button{padding:9px 4px}
#ui button{font-size:13px}#ui .row{gap:6px}
#snd,#full{position:absolute;bottom:4px;width:auto;margin:0;padding:6px 8px;font-size:11px;z-index:2;opacity:.85}
#snd{left:4px}#full{left:150px}
.badge{display:inline-block;min-width:34px;margin-right:6px;padding:2px 4px;border-radius:8px;border:1px solid #fff8;font-size:11px;text-align:center;text-shadow:0 1px 2px #000}`;
document.head.append(css);
const main=document.querySelector("main");let turned=false;
function fit(){turned=innerHeight>innerWidth;const W=turned?innerHeight:innerWidth,H=turned?innerWidth:innerHeight,w=Math.min(W,H*16/9);main.style.width=w+"px";main.style.height=w*9/16+"px";main.style.transform="translate(-50%,-50%)"+(turned?" rotate(90deg)":"")}
addEventListener("resize",fit);fit();
const flatSwipe=swipe;
swipe=function(dx,dy){turned?flatSwipe(dy,-dx):flatSwipe(dx,dy)};
const fs=document.createElement("button");fs.id="full";fs.type="button";fs.textContent="⛶ Full screen";
fs.onclick=async()=>{try{await document.documentElement.requestFullscreen();await screen.orientation.lock("landscape")}catch(e){}};
main.append(fs);
VIEW.splice(0,3,"Najik","Normal","Dur");
applyCfg=(base=>function(){base();cam.fov=[33,40,50][cfg.view];cam.updateProjectionMatrix()})(applyCfg);
applyCfg();
if(S.screen=="home")home();
