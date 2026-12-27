/* Android WebView has no speech synthesis: use the phone's own text-to-speech */
if(window.Android){
window.SpeechSynthesisUtterance=function(t){this.text=t;this.lang="hi-IN";this.rate=1;this.pitch=1};
Object.defineProperty(window,"speechSynthesis",{configurable:true,value:{getVoices:()=>[{lang:"hi-IN"}],cancel:()=>Android.stop(),speak:u=>Android.speak(u.text,u.lang||"hi-IN",u.rate||1,u.pitch||1)}});
}
