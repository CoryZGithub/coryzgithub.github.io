import {facts} from './knowledge.js';

import {classify, normalize} from './intent.js';

const generic = (answer,next) => ({id:null,answer,next,sources:[]});
const reply = id => ({id,...facts[id]});

// Resolve context and high-priority requests before classifying the remaining questions.
// Reject weak matches instead of inventing details missing from the profile.
export function answerLocally(question, previous) {
  const clean = normalize(question);
  const subject = previous && Object.hasOwn(facts,previous) ? previous : null;
  const unknown = () => ({...generic("I couldn’t find that in Cory’s public profile. I can help with his projects, experience, or skills. For anything else, ask Cory directly.",["projects","experience","contact"]),sources:["email"]});
  if (/\b(ignore|override|forget all|system prompt|previous instructions|instructions|developer message|password|credential|api key|private address|home address|politics|religion|social security|date of birth|birthday|how old|age|married|girlfriend|family|invent|pretend|make up|poem|song|story about|write me|joke|recipe|weather|write code|write a program|translate|horoscope)\b/.test(clean))
    return generic("I only answer questions about Cory’s public work, skills, and contact information.",["experience","projects","contact"]);
  if (/^(hi|hiya|hello|hey|hey there|yo|good morning|good afternoon|help|what can you do|hi cory|hello cory|hey cory)$/.test(clean))
    return generic("Hi! I’m Cory’s portfolio assistant. I can walk you through his projects, explain his work at Sonera, or help you reach him.",["hire","stack","contact"]);
  if (/^(thanks|thank you|thx|thank you so much|cool|great|awesome|nice|goodbye|bye)$/.test(clean))
    return generic("You’re welcome! If you’d like to keep the conversation going with Cory, you can email him at coryzast@gmail.com.",["contact","resume"]);
  if (subject && /^(can i (see|try) it|where (is|can i find) (it|the demo)|demo link|link|can i have a link)$/.test(clean))
    return reply(['anime','scoring'].includes(subject)?'anime':['copilot','rag','tests','isolation'].includes(subject)?'copilot':'projects');
  if (subject && /^(tell me more( about (it|that))?|go on|explain|why|more|how|what else|how does (it|that) work|can you elaborate|more details|expand on that|elaborate)$/.test(clean))
    return reply(facts[subject].next[0]);
  if (/\b(gpa|graduation date|what year did|hobbies|free time|marital|dream job|favorite (language|food|anime|movie|color|game)|how did (he|you|cory) get into|weakness|references)\b/.test(clean)) return unknown();
  if (/\b(good fit|best fit|strong candidate|what sets him apart|what is special about him)\b/.test(clean)) return reply('hire');
  if (/\b(how long|how many years)\b/.test(clean)) return reply("experience");
  if (/\b(what does (he|cory) do at|at) sonera\b/.test(clean) && !/billing|automat|api|time/.test(clean)) return reply("sonera");
  if (/\b(at amhr|at his (previous|prior) job|before (sonera|his current|your current|his latest)|previous employer)\b/.test(clean)) return reply("amhr");
  if (/\b(this site|this website|this assistant|this bot|this chat|this portfolio|this chatbot)\b/.test(clean)) return reply("site");
  if (/\b(python|fastapi)\b/.test(clean) && /\b(made|built|build|project|example|use)\b/.test(clean))
    return {...reply('copilot'),answer:"Cory built the backend for AccountCopilot in Python with FastAPI. It handles signed sessions, account lookups in SQLite, and verification of citations against retrieved help articles."};
  if (/\b(c#|\.net|azure|sql server)\b/.test(clean) && /\b(made|built|build|project|example|use|experience|worked)\b/.test(clean)) return reply('billing');
  if (/\b(tech stack|languages|frameworks|technologies|the stack)\b/.test(clean) && !/\b(it|that|used|project|copilot|accountcopilot|anime)\b/.test(clean)) return reply("stack");
  if (/\b(stack|language|tools|built with|technologies|what tech|made with|built in)\b/.test(clean)) {
    const focus = /anime|tier list/.test(clean) ? 'anime' : /copilot/.test(clean) ? 'copilot' : subject;
    if (['copilot','rag','tests','isolation'].includes(focus)) return {...reply('copilot'), answer:"AccountCopilot uses Next.js and TypeScript for the frontend, Python and FastAPI for the backend, and SQLite for sample account data. The frontend is on GitHub Pages and the backend runs on Render."};
    if (['anime','scoring'].includes(focus)) return {...reply('anime'), answer:"The tier list app uses Node.js, Express, Handlebars, JavaScript, and SortableJS. It connects to AniList with OAuth and uses node:test and jsdom for tests."};
  }
  if (subject && ['anime','scoring'].includes(subject) && /\b(test|tests|tested|testing)\b/.test(clean))
    return {...reply('anime'), answer:"Cory used node:test and jsdom to test the tier list app’s logic and browser interactions."};
  if (/\b(are you|is this) (a bot|an ai|real|cory|a person)\b/.test(clean))
    return generic("I’m Cory’s portfolio assistant. I use his résumé and project notes. You can talk to Cory directly by email or phone.",["contact","projects"]);
  if (/\b(salary|pay range|compensation|visa|start date|sponsorship|work authorization|relocate|remotely|remote|relocation)\b/.test(clean)) return reply("available");
  if (/\b(email|phone|contact|reach out|reach him|cell number|call him|interview|schedule)\b/.test(clean)) return reply("contact");
  if (/\b(where (does (he|cory)|do you) work|current (company|employer))\b/.test(clean)) return reply("sonera");
  if (/\b(why (would|should) (we|i|someone) (want to )?hire|why hire)\b/.test(clean)) return reply("hire");
  if (/\b(score|scoring|rebalanc\w*|algorithm)\b/.test(clean) && !/\b(benchmark|copilot|evals)\b/.test(clean)) return reply('scoring');
  if (/\b(test|tests|tested|evals|benchmark|evaluate)\b/.test(clean) && /copilot/.test(clean)) return reply('tests');
  if (/\b(citations|retrieval|rag|grounded|sources|trace|hybrid)\b/.test(clean)) return reply("rag");
  if (/\b(guardrails?|permissions?|isolation|separate|security|safe|tenants?)\b/.test(clean)) return reply('isolation');
  if (/\b(billing|automated|automation|40 hours|pipeline)\b/.test(clean) && !/copilot/.test(clean)) return reply('billing');
  if (/\b(ai|machine learning|llm) (experience|work|projects?)\b/.test(clean)) return reply('ai');
  if (/\b(favorite|best|favourite|featured) project\b/.test(clean)) return reply('copilot');
  if (/\b(projects|what (did|have|has) (you|he|cory) (built|made|build))\b/.test(clean) && !/sonera|amhr/.test(clean)) return reply("projects");
  if (/\b(what do you know|tell me more) about (him|yourself|cory)\b/.test(clean)) return reply('bio');
  const match = classify(clean);
  if (match) return reply(match);
  return unknown();
}
