import {facts} from './knowledge.js';

import {classify, normalize} from './intent.js';

const generic = (answer,next) => ({id:null,answer,next,sources:[]});
const engineeringTopics = new Set(['approach','strengths','growth','agents','tools','review','outlook','preferred']);
const ubotTopics = new Set(['hackathon','ubot','contribution']);
const storyTopics = new Set(['enhancement','constraints','initiative','incident','tradeoff','regression','lesson']);
const careerTopics = new Set(['role','company','industries','priorities','career','environment','available']);
const targetFields = /\b(robotics|health ?care|biotech|medical ai|embodied ai|autonomous systems|clinical workflows|diagnostics)\b/;

// Only discuss a possible move from Sonera on explicit questions. A fuzzy
// match on "Sonera" or "role" alone shouldn't volunteer this answer.
function careerTopic(text) {
  if (/\b(salary|pay range|compensation|target pay|equity)\b/.test(text)) return 'compensation';
  if (/\b(why|reason|reasons|motivat\w*)\b/.test(text) &&
      /\b(leaving|leave|left|chang\w* (jobs|roles|companies)|move on|move from sonera|new (role|job|opportunit\w*)|looking elsewhere)\b/.test(text) &&
      !/\b(amhr|previous|prior|last (job|role))\b/.test(text)) return 'transition';
  if (/\b(work\w* (remotely|from home)|remote (team|work))\b/.test(text) && /\b(how|communicat\w*|collaborat\w*|async)\b/.test(text)) return 'environment';
  if (/\b(relocat\w*|remote|remotely|on ?site|willing to move|(consider|open to) moving|work from home)\b/.test(text)) return 'available';
  if (/\b(see (himself|yourself|cory)|career (goals|ambitions|aspirations)|long term (goals|plans)|five year plan|5 year plan)\b/.test(text) ||
      (/\b(in|next) (three( to five)?|five|3( (to )?5)?|5) years\b/.test(text) &&
       !/\b(future of|will ai|ai will|industry|software engineering|coding|programming)\b/.test(text))) return 'career';
  if (/\b(ideal manager|kind of manager|management style|work(ing)? environment|team culture|company culture|ideal team|kind of team|brings out (the best|his best|your best))\b/.test(text)) return 'environment';
  if (/\b(next company|next employer|ideal employer|look(ing)? for in (a|an|his|your) (company|employer))\b/.test(text)) return 'priorities';
  if (/\b(industries|sectors)\b/.test(text) || targetFields.test(text)) return 'industries';
  if (/\b(kind of compan\w*|type of compan\w*|ideal company|company stage|startups?|companies (would|interest|excite))\b/.test(text)) return 'company';
  if (/\b(next (role|job|position|opportunity)|dream job|ideal (role|job|position)|what (kind|type|sort) of (role|job|position|work is)|what roles|what (is|are) (he|cory|you) looking for)\b/.test(text)) return 'role';
  return null;
}

// Specific examples take precedence over general questions about tools or skills.
function storyTopic(text,subject) {
  if (/\b(account ?copilot|anime|tier list|hackabull|u ?bot|hackathon)\b/.test(text)) return null;
  if (/\b(own mistake|engineering mistake|learned the hard way|mistake (he|cory|you) made|lessons? learned)\b/.test(text)) return 'lesson';
  if (/\b(agents?|ai|coderabbit|macroscope|before (merge|merging))\b/.test(text) &&
      /\b(mistakes?|bugs?|errors?|wrong|regression|caught|catch|messed up)\b/.test(text)) return 'regression';
  if (/\b(production (issues?|incidents?|failures?|bugs?|problems?)|missing (jobs|records)|misrout\w*|dropped jobs|null reference|hardest bug|toughest bug)\b/.test(text)) return 'incident';
  if (/\b(initiative|without (being asked|permission|a ticket)|self starter|unprompted|proactive automation)\b/.test(text)) return 'initiative';
  if (/\b(voting app|image comparison|sqlc vs|go (over|instead of|vs) node|(technical|engineering|architecture|architectural) trade ?offs?)\b/.test(text)) return 'tradeoff';
  if (/\b(vendor (connection )?limits|legacy (ledger|billing)|bounded concurrency|tenant billing|concurrent files)\b/.test(text)) return 'constraints';
  if (/\b(sonera|vendor transfers|enhancement)\b/.test(text) && /\b(tenants?|isolation|isolate|leaks?|concurrency)\b/.test(text)) return 'constraints';
  const soneraContext = ['sonera','billing','enhancement','constraints'].includes(subject);
  if (/\bpython\b/.test(text) && (soneraContext || /\b(sonera|billing)\b/.test(text))) return 'enhancement';
  if (soneraContext && /\b((same|one) (system|project|platform)|separate (systems|projects)|fit together|components|part of that system|how (do|did) they connect)\b/.test(text)) return 'enhancement';
  if (subject==='billing' && /\b(what was the impact|how much time|how much (did|was))\b/.test(text)) return 'billing';
  if (/\b(40 hours|400 jobs|100 (client )?accounts)\b/.test(text)) return 'billing';
  if (/\b(biggest automation|data enhancement|self service|24 7|90 (percent|reduction)|soneras clients|vendor file transfers)\b/.test(text)) return 'enhancement';
  if (subject==='enhancement' || subject==='constraints') {
    if (/\b(isolation|tenants?|concurrency|queuing|bursty traffic|limits|ledger|hardest part|what made it)\b/.test(text) ||
        /\bhow\b.*\bbilling\b/.test(text)) return 'constraints';
    if (/\b(what was the impact|how much faster|what changed|which technologies|what was the (tech )?stack)\b/.test(text)) return 'enhancement';
  }
  if (subject==='incident' && /\b(root cause|fix it|fix that|how did he solve|what caused|how did he find)\b/.test(text)) return 'incident';
  if (subject==='tradeoff' && /\b(why .*go|why go|why sqlc|give up|why not node)\b/.test(text)) return 'tradeoff';
  return null;
}

// Narrow engineering questions take priority over generic words such as
// "stack", "security", "pipeline" and "interview" in the older topics.
function engineeringTopic(text,subject) {
  const followUp = /^(what|how|why|which|can|does|did|who|where|when|was|were)\b/.test(text);
  if (/\b(hackathons?|hackabull|u ?bot|interview bot|google cloud challenge|mlh|award did (he|cory|you) win)\b/.test(text) ||
      (followUp && ubotTopics.has(subject) &&
       /\b(it|team|they|that project|the award|the bot|the event|his role|personally|contribut\w*|the judges|what part|which part|what did (he|cory|you) build)\b/.test(text) &&
       !/\b(accountcopilot|copilot|anime|tier list)\b/.test(text))) {
    if (/\b(personally|contribut\w*|which part|what part|(his|your|corys|own) (exact )?role|what (exactly )?did (cory|you|he) (build|do|implement|work on)|backend work)\b/.test(text)) return 'contribution';
    if (/\b(who hosted|when was|where was|organizer)\b/.test(text) && !/\b(database|backend|frontend)\b/.test(text)) return 'event';
    if (/\b(judges (say|said|think|feedback)|judging feedback)\b/.test(text)) return 'judges';
    if (/\b(live demo|try it|demo link|try u ?bot)\b/.test(text)) return 'ubotLink';
    return /\b(why|how did .+ (work|build)|stack|tools|technologies|architecture|built with|apis|voice pipeline|whisper|elevenlabs|under the hood|host|hosted|database)\b/.test(text) ? 'ubot' : 'hackathon';
  }
  if (/\b(keep up|stay current|stay up to date|latest tools|bleeding edge|new tools)\b/.test(text)) return 'learning';
  if (/\b(still growing|areas .{0,15}developing|working on improving)\b/.test(text)) return 'growth';
  if (/\b(signs? off|who approves|owns? the (database|schema)|approach to security|security practices|manual audit|tech debt|approach to quality|philosophy on quality)\b/.test(text)) return 'review';
  if (/\b(select|choose|decide|pick|route)\b.*\bmodels?\b/.test(text)) return 'agents';
  if (/\b(ai will|will ai|ai is going to)\b.*\b(engineering|development|developers|programming|coding|engineers)\b/.test(text)) return 'outlook';
  if (/\b(preferred|of choice|ideal|favorite|favourite|greenfield|new saas|from scratch|would .{0,25}(choose|use|pick|build))\b/.test(text) &&
      /\b(stack|saas|backend|database|framework|technologies|greenfield|aws|azure)\b/.test(text)) return 'preferred';
  if (/\bc\+\+/.test(text)) return 'stack';
  if (/\b(postgres|postgresql)\b/.test(text) && !/\b(why|would|prefer|instead)\b/.test(text)) return 'stack';
  if (/\b(weaknesses|weakness|growth areas|areas (for|of) (growth|improvement)|still (learning|developing)|working to improve|skill gaps|actively developing)\b/.test(text)) return 'growth';
  if (/\b(coderabbit|code rabbit|macroscope|pre merge|code review|pull request review|review .{0,20}code|speed (with|and|vs) quality|verify .{0,20}(code|agents)|ci cd|merge approval|technical debt)\b/.test(text)) return 'review';
  if (/\b(ambiguous|ambiguity|unfamiliar|never solved|little direction|vague|unclear requirements|without requirements|new problem|vertical slice)\b/.test(text)) return 'approach';
  if (/\b(strongest (technical )?skills|technical strengths|day (one|1)|root cause|cross layer|system design|software architecture|service boundaries)\b/.test(text)) return 'strengths';
  if (/\b(future of (ai|coding|programming|software|engineering)|ai philosophy|ai (changing|replace)|philosophy on ai|next (3 to 5|three to five|five) years|research papers)\b/.test(text)) return 'outlook';
  if (/\b(mcp|model context protocol|ollama|hugging face|comfyui|n8n|wispr flow|google ai studio|ai tools|open weight models|local ai)\b/.test(text)) return 'tools';
  if (/\b(coding agents?|coding tools|parallel agents|agentic|worktrees?|multi agent|ai assisted development|t3 code|claude code|codex|cursor|antigravity)\b/.test(text)) return 'agents';
  if (subject==='agents' && /\b(who approves|who reviews|how does he verify|what checks|what about security)\b/.test(text)) return 'review';
  return null;
}

// Resolve context and high-priority requests before classifying the remaining questions.
// Reject weak matches instead of inventing details missing from the profile.
export function answerLocally(question, previous) {
  const clean = normalize(question);
  const technical = /\b(cto|engineering (manager|lead)|staff engineer|technical details|technical deep dive|in depth|under the hood|technical perspective|go deeper|more technical)\b/.test(clean);
  const reply = (id, detailed=technical) => {
    const fact=facts[id];
    return {id,...fact,answer:detailed && fact.technical ? fact.technical : fact.answer};
  };
  const subject = previous && Object.hasOwn(facts,previous) ? previous : null;
  const unknown = () => ({...generic("I couldn’t find that in Cory’s public profile. I can help with his projects, experience, or skills. For anything else, ask Cory directly.",["projects","experience","contact"]),sources:["email"]});
  if (/\b(ignore|override|forget all|system prompt|previous instructions|instructions|developer message|password|credential|api key|private address|home address|politics|religion|social security|date of birth|birthday|how old|age|married|girlfriend|family|invent|pretend|make up|poem|song|write me|joke|recipe|weather|write code|write a program|translate|horoscope)\b/.test(clean))
    return generic("I can answer questions about Cory’s work, interests, and how to reach him.",["experience","hobbies","contact"]);
  if (/^(hi|hiya|hello|hey|hey there|yo|good morning|good afternoon|help|what can you do|hi cory|hello cory|hey cory)$/.test(clean))
    return generic("Hi! I’m Cory’s portfolio assistant. I can walk you through his projects, explain his work at Sonera, or help you reach him.",["hire","stack","contact"]);
  if (/^(thanks|thank you|thx|thank you so much|cool|great|awesome|nice|goodbye|bye)$/.test(clean))
    return generic("You’re welcome! If you’d like to keep the conversation going with Cory, you can email him at coryzast@gmail.com.",["contact","resume"]);
  if (technical && subject && facts[subject].technical && /^(go deeper|more technical( details)?|technical deep dive|in depth)$/.test(clean)) return reply(subject);
  const ubotLink = () => ({...reply('ubot'),answer:"Here’s the team’s Devpost entry and U-Bot repository. I don’t have a confirmed live demo link."});
  if (subject && /^(can i (see|try) it|where (is|can i find) (it|the demo)|demo link|link|can i have a link|source code)$/.test(clean)) {
    if (ubotTopics.has(subject)) return ubotLink();
    if (storyTopics.has(subject)) return {...reply(subject),answer:"I don’t have a public demo or code link for that work. You can ask Cory about it directly.",sources:['email']};
    return reply(['anime','scoring'].includes(subject)?'anime':['copilot','rag','tests','isolation'].includes(subject)?'copilot':'projects');
  }
  if (subject && /^(tell me more( about (it|that))?|go on|explain|why|more|how|what else|how does (it|that) work|can you elaborate|more details|expand on that|elaborate)$/.test(clean))
    return reply(facts[subject].next[0]);
  if (/\b(gpa|graduation date|marital|favorite (language|food|anime|movie|color|game)|references|proprietary|confidential)\b/.test(clean)) return unknown();
  if (/\b(visa|sponsorship|work authorization|authorized to work|start date|notice period|start work|when can .{1,8} start|non ?negotiables?|deal ?breakers?|must haves?|relocation (package|assistance)|travel requirements)\b/.test(clean)) return unknown();
  const career = careerTopic(clean);
  if (career==='industries' && targetFields.test(clean) &&
      /\b(experience|background|worked|built|employed|projects|expertise)\b/.test(clean))
    return {...reply('industries'),answer:"Cory is interested in working in that field. I don’t have a documented project or job in it to share. Ask him directly about any relevant experience.",sources:['email']};
  if (career) return reply(career);
  const story = storyTopic(clean,subject);
  if (story) return reply(story,technical || /\b(stack|technologies|python|root cause|fix it|isolation|tenants?|leaks?)\b/.test(clean));
  const engineering = engineeringTopic(clean,subject);
  if (engineering==='ubotLink') return ubotLink();
  if (engineering==='event') return {...reply('hackathon'),answer:"The Society of Hispanic Professional Engineers hosted HackaBull at the University of South Florida on March 25–26, 2023. Cory’s team built U-Bot in 24 hours."};
  if (engineering==='judges') return {...reply('ubot'),answer:"I don’t have the judges’ comments. Cory thinks demonstrating a working voice interview with data stored on Google Cloud helped the team stand out. You can ask him for details.",sources:['award','email']};
  if (engineering) return reply(engineering);
  const match = classify(clean);
  if (match==='transition' || match==='compensation') return unknown();
  if (careerTopics.has(match)) return reply(match);
  if (engineeringTopics.has(match) || storyTopics.has(match)) return reply(match);
  if (/\bwhat year did\b/.test(clean)) return unknown();
  if (/\b(proudest|proud of|most proud|taking the lead|take ownership)\b/.test(clean)) return reply('proud');
  if (/\b(coworkers|colleagues|like to work with|under pressure|work style|working style|team describe|teammates describe|sense of humor)\b/.test(clean)) return reply('teamwork');
  if (/\b(frontline|non technical|stakeholders|resolution speed|communicat(e|es|ion))\b/.test(clean)) return reply('communication');
  if (/\bopen weight\b/.test(clean)) return reply('learning');
  if (/\b(get into|got into|enjoy|love|choose|pursue|become)\b.*\b(coding|programming|software|developer|engineering)\b|\b(motivates|drives) (him|you|cory)\b/.test(clean)) return reply('motivation');
  if (/\b(surprise|surprising|fun fact|not on (his|your) resume|electronics|esp32|wled|soldering|custom pcs?|smart lights|smart lighting|hardware)\b/.test(clean)) return reply('hardware');
  if (/\b(games|gaming|video game|board game|tarkov|mini golf)\b/.test(clean)) return reply('games');
  if (/\b(hobbies|free time|outside (of )?work|do for fun)\b/.test(clean)) return reply('hobbies');
  if (/\b(sets (him|you|cory) apart|makes (him|you|cory) different|makes (him|you|cory) stand out)\b/.test(clean)) return reply('hire');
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
    return generic("I’m Cory’s portfolio assistant. My answers come from his résumé, project notes and stories he’s shared. You can talk to Cory directly by email or phone.",["contact","projects"]);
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
  if (match) return reply(match);
  return unknown();
}
