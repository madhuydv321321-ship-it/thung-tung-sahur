const statusEl=document.getElementById('networkStatus');
const modeLabel=document.getElementById('modeLabel');
const speech=document.getElementById('speech');
const character=document.getElementById('character');
const mouth=document.getElementById('mouth');
const settings=document.getElementById('settings');
let selectedVoice='normal', selectedCharacter='tung', speakingTimer=null;

function updateNetwork(){
  const online=navigator.onLine;
  statusEl.classList.toggle('online',online);
  statusEl.querySelector('span').textContent=online?'ONLINE':'OFFLINE';
  modeLabel.textContent=online?'ONLINE MODE':'OFFLINE MODE';
  // Deliberately do not change character, bundle, voice, or animation on network changes.
}
window.addEventListener('online',updateNetwork);
window.addEventListener('offline',updateNetwork);
updateNetwork();

character.addEventListener('dblclick',()=>settings.showModal());
document.getElementById('closeMenu').addEventListener('click',()=>settings.close());
document.getElementById('applyMenu').addEventListener('click',()=>{
  selectedVoice=document.querySelector('#voiceChoices .selected')?.dataset.voice||selectedVoice;
  selectedCharacter=document.querySelector('#characterChoices .selected')?.dataset.character||selectedCharacter;
  character.dataset.character=selectedCharacter;
  settings.close();
  say('Settings apply ho gayi hain!');
});
document.querySelectorAll('#voiceChoices .choice').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('#voiceChoices .choice').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');
}));
document.querySelectorAll('#characterChoices .choice').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('#characterChoices .choice').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');
}));

function say(text){
  speech.textContent=text;
  if(!('speechSynthesis' in window)){speech.textContent=text+' (Is browser mein voice playback available nahi hai.)';return;}
  window.speechSynthesis.cancel();
  const utter=new SpeechSynthesisUtterance(text);
  utter.lang='hi-IN';
  // These are simple speech settings, not true voice cloning or a full voice changer.
  if(selectedVoice==='robot'){utter.rate=.82;utter.pitch=.55;}
  else if(selectedVoice==='funny'){utter.rate=1.18;utter.pitch=1.45;}
  else {utter.rate=1;utter.pitch=1;}
  utter.onstart=()=>{character.classList.add('speaking');clearInterval(speakingTimer);speakingTimer=setInterval(()=>mouth.style.height=(mouth.style.height==='24px'?'10px':'24px'),140);};
  utter.onend=()=>{character.classList.remove('speaking');clearInterval(speakingTimer);mouth.style.height='9px';};
  window.speechSynthesis.speak(utter);
}
document.getElementById('sayHello').addEventListener('click',()=>say('Namaste! Main Tung Tung Sahur Jarvis hoon. Kaise madad karun?'));

function handleCommand(raw){
  const q=raw.toLowerCase();
  if(q.includes('time')||q.includes('समय'))say('Abhi '+new Date().toLocaleTimeString('hi-IN',{hour:'numeric',minute:'2-digit'})+' baj rahe hain.');
  else if(q.includes('date')||q.includes('tarikh')||q.includes('तारीख'))say('Aaj '+new Date().toLocaleDateString('hi-IN',{dateStyle:'full'})+' hai.');
  else if(q.includes('joke')||q.includes('मजाक'))say('Ek joke: Computer thak gaya, kyunki uske bahut saare tabs khule the!');
  else if(q.includes('youtube')){say(navigator.onLine?'YouTube kholne ke liye Android app integration chahiye.':'YouTube ke liye internet chahiye.');}
  else say('Main abhi basic offline commands samajhta hoon. Online AI ko baad mein connect kiya ja sakta hai.');
}
document.querySelectorAll('[data-command]').forEach(btn=>btn.addEventListener('click',()=>{
  const c=btn.dataset.command;
  if(c==='time')handleCommand('time');
  else if(c==='date')handleCommand('date');
  else if(c==='joke')handleCommand('joke');
  else if(c==='torch')say('Torch control ke liye native Android permission aur integration chahiye.');
  else if(c==='youtube')handleCommand('youtube');
}));
document.getElementById('talkBtn').addEventListener('click',()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){say('Is browser mein speech recognition available nahi hai.');return;}
  const rec=new SR();rec.lang='hi-IN';rec.interimResults=false;
  rec.onresult=e=>handleCommand(e.results[0][0].transcript);
  rec.onerror=()=>say('Awaaz samajh nahi aayi. Dobara try karo.');
  rec.start();
});
