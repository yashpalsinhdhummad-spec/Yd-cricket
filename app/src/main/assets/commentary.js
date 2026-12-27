/* live-match Hindi commentary around the ball-by-ball call */
(()=>{
const pick=a=>a[rnd(a.length)],on=()=>cfg.lang&&!mute;
function tell(text,fresh){if(!on())return;try{if(fresh)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text),v=speechSynthesis.getVoices().find(v=>/^hi/i.test(v.lang));u.lang="hi-IN";if(v)u.voice=v;u.rate=1.1;speechSynthesis.speak(u)}catch(e){}}
const team=i=>TEAMS[i][0],batting=m=>team(userBat(m)?S.team:m.opp),bowling=m=>team(userBat(m)?m.opp:S.team);

const baseInnings=innings;
innings=function(){baseInnings();const m=S.m;if(S.screen=="toss"||m.b||m.w)return;
tell(m.inn==1?pick(["नमस्कार और स्वागत है आप सभी का!","नमस्कार दोस्तों, मैदान खचाखच भरा हुआ है!"])+" आज का मुक़ाबला है "+team(S.team)+" और "+team(m.opp)+" के बीच, "+m.o+" ओवर का मैच। "+(m.toss||"")+"पहले बल्लेबाज़ी कर रही है "+batting(m)+"।"
:"दूसरी पारी शुरू होने जा रही है। "+batting(m)+" को जीत के लिए चाहिए "+m.target+" रन।",true)};

const baseDeliver=deliver;
deliver=function(k,acc){const free=!B&&!H;baseDeliver(k,acc);if(!free||!B)return;const bw=bowler().n,bt=batter().n;
tell(pick([bw+" रन-अप पर, सामने हैं "+bt+"।",bw+" तैयार हैं अगली गेंद के लिए।","फ़ील्ड सज चुकी है, गेंदबाज़ी करेंगे "+bw+"।",bt+" क्रीज़ पर चौकन्ने खड़े हैं।","ये आ रहे हैं "+bw+"..."]),true)};

const AFTER={6:["दर्शक झूम उठे हैं!","गेंदबाज़ के पास इसका कोई जवाब नहीं था।","ऐसे शॉट के लिए लोग टिकट खरीदते हैं!"],4:["गेंदबाज़ थोड़े निराश नज़र आ रहे हैं।","कमज़ोर गेंद थी और पूरा फ़ायदा उठाया।"],
2:["विकेटों के बीच शानदार तालमेल।"],1:["समझदारी भरी बल्लेबाज़ी।","स्कोरबोर्ड चलता रहना चाहिए।"],0:["दबाव बढ़ता जा रहा है।","बहुत कसी हुई गेंदबाज़ी।","इस गेंद पर गेंदबाज़ भारी पड़े।"],W:["ये बहुत बड़ा विकेट है!","यहाँ से मैच का रुख बदल सकता है।","फ़ील्डिंग टीम में जश्न का माहौल!"]};
let streak=0;
const baseResult=result;
result=function(){const m=S.m,bt=batter().n,r=m.r,w=m.w,key=m.inn+":b"+bt,before=((m.st||{})[key]||[0])[0];baseResult();
const got=m.r-r,out=m.w>w,after=((m.st||{})[key]||[0])[0];
streak=out?streak+1:0;
if(out||Math.random()<.65)tell(pick(AFTER[out?"W":got===3?2:got]||AFTER[1]));
if(out){if(streak===3)tell("हैट्रिक! क्या कमाल कर दिया, लगातार तीन विकेट!");if(m.w<10)tell("अब "+m.w+" विकेट गिर चुके हैं, नए बल्लेबाज़ मैदान पर आ रहे हैं।")}
for(const n of [50,100,150,200])if(before<n&&after>=n)tell(n>100?bt+" के "+n+" रन पूरे! ऐतिहासिक पारी!":n===100?bt+" का शतक! पूरा स्टेडियम खड़े होकर ताली बजा रहा है!":bt+" का अर्धशतक पूरा! बेहतरीन पारी।");
if(Math.floor(r/50)<Math.floor(m.r/50))tell(batting(m)+" के "+Math.floor(m.r/50)*50+" रन पूरे।");
const left=m.o*6-m.b,need=m.target-m.r,over=m.b%6===0,live=m.w<10&&left>0&&(m.inn===1||need>0);
if(over)tell(m.b/6+" ओवर के बाद "+batting(m)+" का स्कोर है "+m.r+" रन, "+m.w+" विकेट पर।");
if(live&&m.inn===2&&(over||left<=6))tell("जीत के लिए चाहिए "+need+" रन, "+left+" गेंदों में।"+(left<=6?" मैच बेहद रोमांचक मोड़ पर!":""))};

const baseNext=next;
next=function(){const m=S.m,inn=m.inn;baseNext();
if(S.screen=="break")tell("पारी समाप्त! "+bowling(m)+" ने बनाए "+(m.target-1)+" रन। "+batting(m)+" के सामने "+m.target+" रनों का लक्ष्य।");
else if(S.screen=="end"&&inn===2){const tie=m.r===m.target-1,win=m.r>=m.target?batting(m):bowling(m);tell(tie?"क्या मुक़ाबला! मैच टाई हो गया है!":"और इसी के साथ "+win+" ने ये मैच जीत लिया! क्या शानदार खेल देखने को मिला।")}};

const baseHome=home;
home=function(){try{speechSynthesis.cancel()}catch(e){}baseHome()};
})();
