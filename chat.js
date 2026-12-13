import {facts} from './knowledge.js';
import {answerLocally} from './retrieve.js';

const endpoint = 'https://ask-cory.cleanvenus1026.chatgpt.site/api/chat';

export function countEvent(event,client=navigator,send=fetch) {
  if(client.doNotTrack==='1' || client.globalPrivacyControl || client.webdriver) return;
  const url=new URL('events',endpoint);
  url.searchParams.set('event',event);
  send(url,{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{});
}

// The two most recent turns provide context for follow-ups. Keep everything
// in memory. No visitor profile, browser storage or chat transcript database.
export async function answerQuestion(question, topic, history, signal, send=fetch) {
  // These answers and links ship with the scene, independently of the remote assistant.
  if (/\b(leviathan|manta|webgl|glsl|three[. ]js)\b/i.test(question)) return answerLocally(question,topic);
  const timeout = setTimeoutController(signal);
  try {
    const response = await send(endpoint, {
      method:'POST', credentials:'omit', referrerPolicy:'no-referrer',
      signal:timeout.signal, headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        question,
        history:history.slice(-2).map(turn=>({question:turn.question,answer:turn.answer.slice(0,640)}))
      })
    });
    if(response.ok) {
      const {id,answer}=await response.json();
      if(Object.hasOwn(facts,id) && typeof answer==='string' && answer.trim() && answer.length<=1100) {
        return {id,answer,sources:facts[id].sources,next:facts[id].next};
      }
    }
  } catch {
    // A public visitor can keep asking questions if the network or AI is unavailable.
  } finally {
    timeout.cleanup();
  }
  return answerLocally(question,topic);
}

function setTimeoutController(parent) {
  const controller=new AbortController();
  const abort=()=>controller.abort();
  const timer=setTimeout(abort,11_000);
  if(parent.aborted) abort();
  else parent.addEventListener('abort',abort,{once:true});
  return {signal:controller.signal,cleanup(){
    clearTimeout(timer);
    parent.removeEventListener('abort',abort);
  }};
}
