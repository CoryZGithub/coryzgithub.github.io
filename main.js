import { facts, links } from './knowledge.js';
import { answerLocally } from './retrieve.js';
import { answerQuestion, countEvent } from './chat.js';

const $ = s => document.querySelector(s);
const dialog = $('#chat'), log = $('.log'), suggestions = $('.suggestions');
const homeInput = $('#ask input'), chatInput = $('#chat input');
const preview=$('.leviathan video');
if(preview && 'IntersectionObserver' in window && !navigator.connection?.saveData) {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false;
  function syncPreview(){
    if(visible && !reduce.matches && !document.hidden) preview.play().catch(()=>{});
    else preview.pause();
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    syncPreview();
  }).observe(preview);
  reduce.addEventListener('change',syncPreview);
  document.addEventListener('visibilitychange',syncPreview);
}
const menu = $('.menu'), nav = $('#nav');
const speech = window.speechSynthesis;
let topic = null, timer, recognizer, reading, pending;
const history = [];
const track=event=>{
  if(location.origin==='https://coryzastoupil.dev') countEvent(event);
};
const destinations=new Map(['resume','copilot','anime','email','phone'].map(key=>[new URL(links[key][1],location.origin).href,key]));
document.addEventListener('click',e=>{
  const event=destinations.get(e.target.closest('a')?.href);
  if(event) track(event);
});
if(document.visibilityState==='visible') track('view');
else document.addEventListener('visibilitychange',function onVisible(){
  if(document.visibilityState!=='visible') return;
  document.removeEventListener('visibilitychange',onVisible);
  track('view');
});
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
    button.onclick=()=>ask(facts[key].ask,true);
    suggestions.append(button);
  }
  requestAnimationFrame(()=>log.scrollTop=log.scrollHeight);
}
function welcome() {
  pending?.abort();
  pending=null;
  $('#chat .send').disabled=false;
  history.length=0;
  topic=null;
  log.replaceChildren();
  showAnswer({id:null,answer:"Hi! Ask me about Cory’s projects, what he’s like to work with, or what he builds after hours.",sources:[],next:['projects','teamwork']});
}
function openChat() {
  if(!dialog.open) dialog.showModal();
  if(!log.children.length) welcome();
  chatInput.focus({preventScroll:true});
}
async function ask(text, suggested=false) {
  const question=text.trim();
  stopReading();
  recognizer?.abort();
  openChat();
  if(!question || pending) return;
  track(suggested?'suggestion':'chat');
  homeInput.value=chatInput.value='';
  log.append(element('div',question,'question message'));
  let result;
  if(suggested) {
    result=answerLocally(question,topic);
  } else {
    const controller=new AbortController();
    pending=controller;
    $('#chat .send').disabled=true;
    suggestions.replaceChildren();
    const progress=element('div','Checking Cory’s profile…','message progress');
    log.append(progress);
    log.scrollTop=log.scrollHeight;
    result=await answerQuestion(question,topic,history,controller.signal);
    if(controller!==pending) return;
    progress.remove();
    pending=null;
    $('#chat .send').disabled=false;
  }
  history.push({question,answer:result.answer});
  if(history.length>2) history.shift();
  showAnswer(result);
}
$('.meet').onclick=openChat;
for (const button of document.querySelectorAll('.hints button,[data-question]')) {
  button.onclick=()=>ask(button.dataset.question || button.textContent,true);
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
  if(pending) {
    pending.abort();
    pending=null;
    $('#chat .send').disabled=false;
    const progress=log.querySelector('.progress');
    const last=progress?.previousElementSibling;
    progress?.remove();
    if(last) showAnswer(answerLocally(last.textContent,topic));
  }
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
