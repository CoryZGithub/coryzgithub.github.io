import { facts, links } from './knowledge.js';
import { answerLocally } from './retrieve.js';

const $ = s => document.querySelector(s);
const dialog = $('#chat'), log = $('.log'), suggestions = $('.suggestions');
const homeInput = $('#ask input'), chatInput = $('#chat input');
const menu = $('.menu'), nav = $('#nav');
const speech = window.speechSynthesis;
let topic = null, timer, recognizer, reading;
function element(tag, label, style) {
  const node = document.createElement(tag);
  if (label) node.textContent = label;
  if (style) node.className = style;
  return node;
}
function toast(text) {
  const notice = $('.notice');
  (dialog.open ? dialog : document.body).append(notice);
  notice.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(()=>notice.textContent='',3200);
}
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('use').setAttribute('href', open?'#close':'#menu');
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => { if(!menu.contains(e.target)) toggleMenu(false) });
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && nav.classList.contains('open')) {toggleMenu(false);menu.focus()}
});
for (const button of document.querySelectorAll('.copy')) {
  button.onclick = async () => {
    const text = button.previousElementSibling.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      button.querySelector('use').setAttribute('href','#check');
      toast('Copied '+text);
      setTimeout(()=>button.querySelector('use').setAttribute('href','#copy'),2000);
    } catch {toast('Copy this contact detail manually — '+text)}
  };
}

function stopReading() {
  if (!reading) return;
  const prev = reading;
  reading = null;
  prev.setAttribute('aria-pressed','false');
  prev.setAttribute('aria-label','Read answer aloud');
  speech.cancel();
}
function read(text, button) {
  const stop = reading===button;
  stopReading();
  if(stop) return;
  const message = new SpeechSynthesisUtterance(text);
  message.lang = 'en-US';
  reading = button;
  button.setAttribute('aria-label','Stop reading');
  button.setAttribute('aria-pressed','true');
  message.onend = message.onerror = () => { if(reading===button) stopReading() };
  speech.speak(message);
}
function showAnswer({id,answer,sources,next}) {
  if(id) topic=id;
  const row = element('div');
  row.append(element('div',answer,'message'));
  const actions = element('div','','answers');
  for (const source of sources) {
    const [label, href] = links[source];
    const link = element('a',label);
    link.href=href;
    if(!/^(mailto:|tel:)/.test(href)) {link.target='_blank';link.rel='noopener'}
    actions.append(link);
  }
  if(speech && window.SpeechSynthesisUtterance) {
    const audio=element('button','','icon');
    audio.innerHTML='<svg aria-hidden="true"><use href="#sound"/></svg>';
    audio.setAttribute('aria-label','Read answer aloud');
    audio.onclick=()=>read(answer,audio);
    actions.append(audio);
  }
  row.append(actions);
  log.append(row);
  suggestions.replaceChildren();
  for(const key of next.slice(0,2)) {
    const button=element('button',facts[key].ask);
    button.onclick=()=>ask(facts[key].ask);
    suggestions.append(button);
  }
  requestAnimationFrame(()=>log.scrollTop=log.scrollHeight);
}
function welcome() {
  topic=null;
  log.replaceChildren();
  showAnswer({id:null,answer:"Hi! I’m Cory’s portfolio assistant. Ask me about a project, his experience, or how to reach him.",sources:[],next:['projects','experience']});
}
function openChat() {
  if(!dialog.open) dialog.showModal();
  if(!log.children.length) welcome();
  chatInput.focus({preventScroll:true});
}
function ask(text) {
  const question=text.trim();
  stopReading();
  recognizer?.abort();
  openChat();
  if(!question) return;
  homeInput.value=chatInput.value='';
  log.append(element('div',question,'question message'));
  showAnswer(answerLocally(question,topic));
}
$('.meet').onclick=openChat;
for (const button of document.querySelectorAll('.hints button,[data-question]')) {
  button.onclick=()=>ask(button.dataset.question || button.textContent);
}
for(const form of document.querySelectorAll('.composer')) {
  form.onsubmit=event=>{
    event.preventDefault();
    ask(form.querySelector('input').value);
  };
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close()};
dialog.onclose=()=>{
  stopReading();
  recognizer?.abort();
  $('.notice').textContent='';
};
$('#clear').onclick=()=>{
  stopReading();
  recognizer?.abort();
  chatInput.value='';
  welcome();
  chatInput.focus();
};
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if(Recognition) for(const button of document.querySelectorAll('.mic')) {
  button.hidden=false;
  button.onclick=()=>{
    if(recognizer) {recognizer.stop();return}
    stopReading();
    const input=button.closest('form').querySelector('input');
    const session=new Recognition();
    session.lang='en-US';
    session.interimResults=false;
    session.onresult=e=>{
      input.value=e.results[0][0].transcript.slice(0,input.maxLength);
      input.focus();
    };
    session.onerror=e=>{
      if(e.error!=='aborted') toast('Voice input unavailable. Type your question instead.');
    };
    const finish=()=>{
      button.setAttribute('aria-pressed','false');
      button.setAttribute('aria-label','Speak a question');
      input.placeholder=input.dataset.placeholder;
      recognizer=null;
    };
    session.onend=finish;
    input.dataset.placeholder=input.placeholder;
    recognizer=session;
    button.setAttribute('aria-label','Stop listening');
    button.setAttribute('aria-pressed','true');
    input.placeholder='Listening…';
    try { session.start() } catch {finish();toast('Voice input unavailable. You can still type.')}
  };
}
