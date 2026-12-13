// Public facts only. Each response carries its own supporting links and follow-ups.
export const links = {
  resume: ["Résumé (PDF)", "/Cory-Zastoupil-Resume.pdf"],
  email: ["Email Cory", "mailto:coryzast@gmail.com"],
  phone: ["Call Cory", "tel:+17012903882"],
  linkedin: ["LinkedIn", "https://www.linkedin.com/in/cory-zastoupil/"],
  github: ["GitHub", "https://github.com/CoryZGithub"],
  copilot: ["Try AccountCopilot", "https://coryzgithub.github.io/accountcopilot/"],
  code: ["Source code", "https://github.com/CoryZGithub/accountcopilot"],
  award: ["HackaBull award", "https://devpost.com/software/u-bot-interview-bot"],
  ubot: ["U-Bot source", "https://github.com/CoryZGithub/U_Bot"],
  anime: ["Try the tier list", "https://anitiers.com/"],
};

export const facts = {
  bio: {
    ask: "Who is Cory?",
    matches: "who is cory|who are you|tell me about yourself|about him|about cory|summarize cory|introduce yourself|introduction|background|overview|elevator pitch|what do you do|what does he do|what does cory do|what kind of work does cory do|what does he do for a living|what is his profession|what is his specialty|give me a summary|describe him|who is this guy|who am i talking to|cory zastoupil|tell me about you",
    answer: "Cory Zastoupil is a software engineer in Tampa who builds systems that take repetitive work off people’s plates. At Sonera he automated billing and data enrichment, saving over 40 hours a week. He also built AccountCopilot, an AI assistant that explains sample invoices and shows its sources.",
    sources: ["resume", "copilot"], next: ["strengths", "motivation", "experience"]
  },
  motivation: {
    ask: "Why did he get into programming?",
    matches: "why software engineering|why programming|motivation|what drives him|what motivates cory|why did you become a developer|how did he get into software|why did he become a software engineer|what do you enjoy about programming|what does he love about coding|what got you into programming",
    answer: "Cory got into programming because he kept having ideas for things he wanted to build. His favorite part is seeing someone use what he made and realizing they’ve just gotten hours of their week back.",
    sources: [], next: ["proud", "hobbies"]
  },
  learning: {
    ask: "How does he stay current?",
    matches: "keep up|staying current|stay up to date|learn new tools|bleeding edge|latest tools|latest ai|learning|how do you keep learning|what does he teach his team|open weight models|side tools|experiments with ai|side projects outside work",
    answer: "Cory spends evenings trying open-weight video and audio models, experimenting with teams of AI agents, and building browser extensions. When he finds a tool or security practice his team could use, he walks them through how it works and where it fits.",
    sources: [], next: ["hackathon", "agents"]
  },
  proud: {
    ask: "What’s he proudest of?",
    matches: "most proud|proudest achievement|what is he proud of|what are you most proud of|proudest project|what gave him confidence|ownership|taking the lead|taking initiative|ambiguous problems|end to end ownership",
    answer: "Cory is especially proud of automating how data moves in and out of systems serving enterprise clients. Seeing how much work he could take off his team’s plate gave him the confidence to lead projects without a clear solution and start building more of his own ideas after hours.",
    sources: ["resume"], next: ["enhancement", "initiative"]
  },
  teamwork: {
    ask: "What’s he like to work with?",
    matches: "team dynamics|coworkers|colleagues|team describe him|what is cory like|working style|work ethic|personality|how does he handle pressure|under pressure|dry humor|sense of humor|teammate|what are you like to work with",
    answer: "Cory describes himself as direct, calm when something breaks, and quick with a dry joke when things get tense. He likes being someone teammates can bounce ideas off. As he puts it, “If I tell you I’ve got it, you don’t have to follow up.”",
    sources: [], next: ["communication", "proud"]
  },
  communication: {
    ask: "How does he explain technical decisions?",
    matches: "communication|communicate|explain trade offs|non technical|stakeholders|frontline support|technical support background|support background|top 5 percent|resolution speed|support career|early career|how did support shape him",
    answer: "Cory started in frontline tech support, where he says he ranked in the top 5% across multiple centers for resolution speed. That experience taught him to explain what a decision means for the person affected. He can dig into a database schema with an engineer and explain the trade-offs to a customer in plain language.",
    sources: [], next: ["support", "teamwork"]
  },
  hobbies: {
    ask: "What does he do outside work?",
    matches: "hobbies|hobby|free time|outside work|outside of work|after hours|interests|what do you do for fun|weekends|unwind|soccer|strength training|cooking|fitness|off the clock|when he is not coding|what does he do for fun",
    answer: "Cory builds custom PCs and smart lights, plays outdoor soccer, lifts weights and cooks meals around his training goals. He also loves strategy games. If you’ve got a couple of hours, ask him what’s new in AI.",
    sources: [], next: ["hardware", "games"]
  },
  hardware: {
    ask: "What might surprise someone about him?",
    matches: "fun fact|surprising fact|surprise me|something surprising|something not on his resume|hands on|diy|hardware|electronics|lighting|smart lights|custom pcs|esp32|wled|multimeter|soldering|cars|black box",
    answer: "Cory is as comfortable with a soldering iron as he is with a code editor. He’s wired smart lights from scratch using ESP32 microcontrollers and WLED, tuned custom PCs, and worked on his own car. Whether it’s a neural network or a wiring harness, he wants to know what’s going on inside.",
    sources: [], next: ["hobbies", "learning"]
  },
  games: {
    ask: "Which games does he play?",
    matches: "video games|board games|games|gaming|what do you play|strategy games|magic the gathering|blood on the clocktower|global war 1936|escape from tarkov|vr mini golf|social deduction",
    answer: "Cory likes strategy and social deduction games, including Magic: The Gathering, Blood on the Clocktower and Global War 1936. He also plays Escape from Tarkov, Rust and VR mini golf.",
    sources: [], next: ["hobbies", "hardware"]
  },
  hackathon: {
    ask: "What did he win at a hackathon?",
    matches: "hackathon|hackathons|hackabull|u bot|ubot|interview bot|google cloud challenge|mlh|what has he won|awards|competition|chatbot he won with|winning project",
    answer: "Cory’s four-person team won the MLH Google Cloud challenge at HackaBull 2023 at the University of South Florida. In 24 hours, they built U-Bot, a voice interviewer that let candidates practice behavioral and technical questions, choose an interviewer personality and voice, and get feedback.",
    sources: ["award", "ubot"], next: ["contribution", "ubot"]
  },
  contribution: {
    ask: "What did Cory personally build on U-Bot?",
    matches: "his part of u bot|his hackathon contribution|what was his role at hackabull|u bot backend|what did cory contribute to u bot",
    answer: "Cory worked on U-Bot’s Python and Django backend. He helped connect speech recognition, interview questions, feedback and spoken replies into one conversation. He also connected the API to PostgreSQL on Google Cloud so the team could save interview sessions during the live demo.",
    technical: "Cory helped wire Whisper, ChatGPT and ElevenLabs into the Django request cycle. He worked on passing data between APIs, keeping the interviewer’s persona consistent and reducing delays between turns. He also connected endpoints to PostgreSQL on Google Cloud and coordinated API contracts and Git branches with his teammates.",
    sources: ["ubot", "award"], next: ["ubot", "hackathon"]
  },
  ubot: {
    ask: "How did U-Bot work?",
    matches: "voice interviewer|voice assistant|whisper|elevenlabs|how was ubot built|u bot architecture|interview bot stack|why did u bot win",
    answer: "Whisper transcribed the candidate’s voice, ChatGPT handled the interview and feedback, and ElevenLabs spoke the replies. The team connected a Next.js and Semantic UI frontend to Django and stored data in PostgreSQL on Google Cloud. Cory thinks showing the judges that entire loop working live helped the team win.",
    sources: ["ubot", "award"], next: ["contribution", "hackathon"]
  },
  location: {
    ask: "Where is Cory based?",
    matches: "where do you live|where in the world|what part of the country|where is he from|where does he live|where is he|where is cory based|where are you|located|location|live in|tampa|florida|city|timezone|time zone|based in",
    answer: "Cory is based in Tampa, Florida, in the Eastern time zone. He’s open to remote work and willing to relocate for the right onsite role.",
    sources: ["email", "resume"], next: ["available", "contact"]
  },
  contact: {
    ask: "How can I reach him?",
    matches: "contact|reach out|reach him|reach cory|email|e-mail|call|cell|phone|phone number|talk to cory|message|connect|interview|schedule|contact details|get in touch|meet him|how can i get ahold of him|send a message|talk to him|speak with him|speak to a human|personal contact|invite him to an interview|text him|write to cory",
    answer: "Email Cory at coryzast@gmail.com or call (701) 290-3882. If you’re reaching out about a role, include a little about the team and what you’re building.",
    sources: ["email", "phone", "linkedin"], next: ["resume", "stack"]
  },
  resume: {
    ask: "Can I see his résumé?",
    matches: "resume|cv|curriculum vitae|pdf resume|download resume|download cv",
    answer: "Here’s Cory’s résumé with his work at Sonera and AMHR, project details, education, skills, and contact information.",
    sources: ["resume", "linkedin"], next: ["experience", "hire"]
  },
  profiles: {
    ask: "Where can I see his code?",
    matches: "github|git hub|portfolio link|source code|repositories|repo|open source|linkedin|linked in|socials|social media|code samples|see his code",
    answer: "Cory’s public code is on GitHub under CoryZGithub. AccountCopilot is a good starting point. Its repository includes the application, evaluation suite, and a guide to how the assistant checks its sources.",
    sources: ["github", "code", "linkedin"], next: ["copilot", "tests"]
  },
  available: {
    ask: "Is he open to roles?",
    matches: "new job|opportunities|relocate|open to roles|availability|looking for work|job search|open to a job|open to new jobs|open to work|available|hiring|hire him|hire cory|for hire|remote|onsite|on site|relocation|new roles|willing to move",
    answer: "Cory is open to new roles. He’s based in Tampa and open to remote work. He’s also happy to relocate for the right onsite role, especially for a chance to work directly with engineers and product or hardware teams.",
    sources: ["email", "linkedin"], next: ["role", "contact"]
  },
  role: {
    ask: "What’s his ideal next role?",
    matches: "dream job|ideal job|next job|next position|next opportunity|roles is he targeting|what kinds of roles|what is he looking for|what does he want to do next|what role does he want|ideal next role|what kind of job|type of position",
    answer: "Cory is looking for a role as an applied AI engineer, a product-minded software engineer or a systems engineer. He wants to work with the people doing a job, spot what’s slowing them down, and own the solution from the first design through production.",
    technical: "Cory wants to design and ship applied AI and software systems. He’d like to own data models, service boundaries, API and MCP contracts, and security decisions for products like multi-agent workflows that connect to enterprise tools. He’d also improve CI, independent code review and production monitoring as the team grows.",
    sources: ["email"], next: ["company", "environment", "career"]
  },
  company: {
    ask: "What kind of company interests him?",
    matches: "ideal company|what kind of company excites you|preferred companies|company size|startup|startups|early stage|company stage|established companies|what companies excite him|what type of company",
    answer: "Cory likes startups building AI products, robotics companies and fast-moving SaaS teams. A small team inside a larger company can be just as appealing. What matters most is whether engineers work closely with users, can use coding agents effectively and get changes into people’s hands quickly.",
    sources: [], next: ["industries", "priorities"]
  },
  industries: {
    ask: "Which industries interest him?",
    matches: "industries|sectors|fields of interest|robotics|embodied ai|healthcare|biotech|medical ai|developer tooling|developer infrastructure|autonomous systems",
    answer: "Robotics is a big draw for Cory, from simulation and control software to connecting hardware and software in autonomous systems. He’s also interested in AI for diagnostics and clinical workflows, biotech, developer tools and SaaS products that automate data-heavy work.",
    sources: [], next: ["role", "hardware"]
  },
  priorities: {
    ask: "What does he value in an employer?",
    matches: "next employer|ideal employer|what matters most in a job|what does he look for in a company|what is important to him in a role|what does he value in a job|employer priorities",
    answer: "Cory wants a hard problem, a clear goal and the trust to decide how to solve it. He values peers who can stretch his skills in areas like distributed systems, applied AI and robotics. He also wants fair, competitive compensation that reflects his contribution.",
    sources: [], next: ["environment", "career"]
  },
  career: {
    ask: "Where does he see himself in five years?",
    matches: "career goals|career ambitions|long term goals|career path|five year plan|staff engineer ambitions|founding engineer|technical leadership|career aspirations|where do you see yourself|what does he want to do in the future",
    answer: "In three to five years, Cory would like to be a staff or principal systems architect, technical lead or founding engineer. He wants to help a founder or CTO decide what to build, own the platform and AI architecture, and still build the hardest parts himself. He’d also shape how the team uses agents, tests changes and ships software.",
    sources: [], next: ["role", "growth"]
  },
  environment: {
    ask: "What team brings out his best?",
    matches: "ideal team|ideal manager|management style|manager would he like|work environment|working environment|company culture|team culture|preferred team|team size|best environment|where does he thrive|how does he work remotely|async collaboration",
    answer: "Cory does his best work on small, experienced teams with clear goals and candid feedback. He likes working directly with founders, product leads and teammates to define a problem, then taking responsibility for delivery. On remote teams he keeps people in the loop with written specs, proactive updates and focused pull requests.",
    sources: [], next: ["teamwork", "available"]
  },
  transition: {
    ask: "Why is he considering a move from Sonera?",
    matches: "why leave sonera|why is he leaving|why change jobs|why are you looking for a new role",
    answer: "At Sonera, Cory has built and supported enterprise systems across SQL Server, Azure and third-party integrations. His role splits his time between support administration and engineering. He’s looking for a position where he can focus full time on designing and shipping software and applied AI systems.",
    sources: ["email"], next: ["billing", "role"]
  },
  compensation: {
    ask: "What are his compensation expectations?",
    matches: "salary|compensation|pay range|salary expectations|target pay|equity",
    answer: "Cory is looking for competitive compensation that reflects the scope and impact of the role, with upside where appropriate. I don’t have a salary figure or range to share. You can discuss the specifics directly with him.",
    sources: ["email"], next: ["contact", "role"]
  },
  hire: {
    ask: "Why hire Cory?",
    matches: "why hire you|why hire cory|why should i hire|why should we hire|why cory|why him|good fit|stand out|strength|unique|proud of|best achievement|biggest achievement|career highlight|accomplishment|impress|impact|success|most impressive|strongest|what makes you|what makes him a great developer|what sets him apart|how is he different|strong candidate|value to our team|biggest win|biggest challenge|hardest problem|most proud|sell me|good candidate|qualified",
    answer: "Cory notices when a team keeps losing time to the same problem and takes responsibility for fixing it. At Sonera, he automated billing and data enrichment across four vendors, saving over 40 hours a week. He also keeps up with new tools and shows teammates how to use them in their own work.",
    sources: ["resume"], next: ["approach", "teamwork", "billing"]
  },
  approach: {
    ask: "How does he tackle a new problem?",
    matches: "unfamiliar problem|new problem|never solved|ambiguous assignment|little direction|vague requirements|unclear requirements|problem solving|how does he approach a problem|what does he do first|first steps|success criteria|unknowns|vertical slices|scope a project|stakeholder alignment",
    answer: "Cory starts by writing down the business outcome, constraints and what success looks like. He checks that with stakeholders, then tests the riskiest assumption in a small prototype. He builds one working piece from database to interface so people can try it early and steer the next decision.",
    technical: "Cory maps API contracts, schemas, vendor limits and failure modes. He tests the biggest unknown, such as throughput on an undocumented API, under realistic conditions. He then ships a narrow path through storage, backend and UI, complete with logs, recovery steps and a rollback plan.",
    sources: [], next: ["strengths", "review"]
  },
  strengths: {
    ask: "What can he own from day one?",
    matches: "strongest technical skills|technical strengths|strongest skills|core strengths|day one|day 1|what can he own|system design|system architecture|architecture skills|cross layer debugging|root cause|troubleshoot|production debugging|service boundaries|technical ownership",
    answer: "Give Cory a process that keeps breaking between teams or systems. He can trace where it fails, agree on what a fix needs to accomplish, and own the design through rollout. At Sonera, his work across four vendors cut turnaround from hours to minutes.",
    technical: "Cory designs relational schemas, API contracts, access controls and recovery paths. For a failure spanning a webhook, a database and a screen, he reproduces the problem and checks what crossed each boundary to isolate where the result first went wrong.",
    sources: ["resume"], next: ["initiative", "incident"]
  },
  growth: {
    ask: "What’s he working to improve?",
    matches: "weakness|weaknesses|areas for improvement|areas for growth|still learning|actively developing|developing skills|skill gaps|where is he growing|distributed systems|multi region|event streaming|distributed migrations|continuous evals|production llm evaluations|model drift|token economics",
    answer: "Cory is building more experience with multi-region systems, high-volume event streams and database migrations without downtime. He also wants to extend his AI testing into continuous production checks for model drift, latency, regressions and cost.",
    sources: [], next: ["tests", "outlook"]
  },
  preferred: {
    ask: "What would he use for a new SaaS app?",
    matches: "preferred tech stack|preferred stack|ideal stack|technology choices|new saas|build from scratch|greenfield|saas stack|what would he choose|what would you use|why postgres|sqlc|pgvector|which backend would|go or python",
    answer: "Cory would start with Next.js, TypeScript, Tailwind and PostgreSQL. A small team could keep the backend in Node.js to ship quickly. For heavy concurrency he’d choose Go with sqlc, and for AI workflows he’d use Python with FastAPI. He favors Docker and managed hosting to keep operations simple.",
    technical: "Cory favors PostgreSQL for transactions, JSONB, text search and pgvector in one store. He’d use Go with sqlc for high-concurrency APIs, FastAPI for AI and data work, or Node.js for a small team sharing one TypeScript codebase. He’d add tracing and evaluations early and choose models by reasoning needs, latency and cost.",
    sources: [], next: ["tradeoff", "approach"]
  },
  stack: {
    ask: "What’s his tech stack?",
    matches: "tech stack|technology stack|your stack|languages|frameworks|code stack|what tech|what does he know|what can you code|what is he good at|what does he work with|tools does he use|skills|programming|technologies|code in|coding|expertise|proficient|typescript|javascript|react|nextjs|next js|python|c#|.net|java|fastapi|frontend|front end|backend|back end|full stack|nodejs|express|databases|sql|docker|aws|azure|cloud experience|technical skills|tech does",
    answer: "At Sonera, Cory used Python for self-service file processing and C#/.NET for billing in the same Azure system. He also used React, TypeScript and SQL Server. AccountCopilot pairs Next.js with Python, FastAPI and SQLite. His background also includes PostgreSQL, Go, C and C++.",
    sources: ["resume", "github"], next: ["preferred", "agents"]
  },
  experience: {
    ask: "Where has he worked?",
    matches: "experience|work history|previous jobs|career|years|work experience|where has he worked|where have you worked|how long have you been a software engineer|how long has he been coding|how many years of experience|how long have you been in tech|experience level|employment dates|past work|professional|jobs|employers|work background|employment|history|previous role|companies",
    answer: "Cory has been a software engineer at Sonera since 2024, working on billing automation, APIs, and enterprise support. In 2022–2023 he worked at AMHR as a software engineer and AI researcher, building research tools and studying language model reasoning.",
    sources: ["resume", "linkedin"], next: ["sonera", "amhr", "education"]
  },
  sonera: {
    ask: "What does he do at Sonera?",
    matches: "sonera|current employer|current job|current role|where does he work|where do you work|where does cory work|day job|who does he work for|who do you work for|what are you working on|current company|job title",
    answer: "At Sonera, Cory builds automation for billing and data enrichment. He also handles production API escalations for enterprise clients and built workflows connecting tools like Zendesk, Salesforce, and HubSpot.",
    sources: ["resume"], next: ["billing", "support", "stack"]
  },
  billing: {
    ask: "How did he save 40 hours?",
    matches: "automate|automation|automated|billing pipeline|data enrichment|save 40 hours|save time|40 hours|hours a week|vendor|how much time|time saved|save his team|saving time|how many hours|reduce costs|what did he do to cut turnaround|40+|manual work|400 jobs|turnaround|save 40|reconcile|efficiency|billing automation|time savings",
    answer: "Cory connected self-service file processing in Python with C#/.NET billing in one system at Sonera. The system handles about 400 jobs a month across four vendors and 20 job types, and reconciles billing for 100 client accounts. Automating that work saves the team over 40 hours a week.",
    sources: ["resume"], next: ["enhancement", "support", "contact"]
  },
  enhancement: {
    ask: "What did he automate for Sonera’s clients?",
    matches: "biggest automation achievement|self service|data enhancement|sonera platform|24 7|90 percent|client turnaround|manual handoffs|vendor file transfers|azure platform|file processing",
    answer: "Cory built a system at Sonera that lets clients submit files around the clock. Its Python component checks files, manages vendor transfers and returns results. Its C#/.NET component automates billing for completed jobs. Cory says the switch from manual handoffs to self-service cut client turnaround time by over 90%.",
    technical: "Python and C#/.NET power different components of the same Azure system at Sonera. The Python backend uses Azure SQL and Windows services on an Azure VM to track file processing and encrypted SFTP or FTPS transfers. The C#/.NET component automates billing. Middleware maps each completed job to the right client in the existing ledger.",
    sources: [], next: ["constraints", "initiative"]
  },
  constraints: {
    ask: "How did he handle vendor limits and billing?",
    matches: "vendor limits|sftp limits|bounded concurrency|job queues|multi file concurrency|legacy ledger|tenant billing|legacy billing|vendor connections|bursty uploads",
    answer: "A file could take over 20 minutes to process, and the vendor limited simultaneous connections. Cory queued uploads, tracked each job and limited how many ran at once. He also built a bridge that matched each completed job to the right customer in the existing billing system, avoiding a ledger rewrite.",
    technical: "Cory tracked each job’s state and bounded concurrent transfers so bursts from multiple clients stayed within vendor connection limits. He kept tenant data separate through ingestion, transfer and callbacks. Middleware translated tenant identity and job completion events into entries in the legacy billing ledger.",
    sources: [], next: ["enhancement", "tradeoff"]
  },
  incident: {
    ask: "How did he track down missing jobs?",
    matches: "production incident|production issue|production bug|hardest debugging problem|missing jobs|dropped records|misrouted events|silent failures|null reference|troubleshoot a production problem",
    answer: "Jobs were disappearing or going to the wrong place without an obvious crash. Cory matched SQL Server records to Azure worker logs and found two interacting problems. Some requests arrived incomplete, and routing sometimes duplicated or misassigned events. He fixed both paths and added logging so the next failure would leave a trail.",
    technical: "Cory traced events from email and API intake through SQL Server, an Azure worker and downstream integrations. Partial payloads triggered a null reference in the worker, while routing errors let duplicate or misattributed events collide. He fixed null handling, validated incoming data, filtered duplicates and added structured logs.",
    sources: [], next: ["support", "lesson"]
  },
  initiative: {
    ask: "When did he take initiative without being asked?",
    matches: "initiative|proactive|self starter|unprompted|without permission|without being asked|before a ticket|workflow prototypes|internal tools|took the initiative|mcp integrations",
    answer: "Cory noticed teammates repeatedly moving information between tickets, CRM records, documents and vendor files. He mapped where they lost time and showed leadership working tools, including a web interface for file transfers. The automation saved hours of recurring work and helped shape the larger Azure platform.",
    technical: "Cory prototyped ticket routing fixes, CRM and document workflows, and a web interface for vendor FTPS transfers. He also prototyped MCP connections to Zendesk, Salesforce, DocuSign and SQL databases so an agent could handle routine lookups across systems.",
    sources: [], next: ["enhancement", "tools"]
  },
  tradeoff: {
    ask: "Why did he choose Go for a voting app?",
    matches: "technical trade off|architecture tradeoff|image comparison|voting app|go instead of node|why did he choose go|sqlc vs orm|what did he give up|design decision",
    answer: "For a mobile image voting app, Cory could have shared TypeScript types with his Next.js frontend and built the first version faster. He chose Go, PostgreSQL and sqlc because he wanted to see exactly which queries ran when votes arrived in bursts and make those queries easier to debug.",
    technical: "Cory wrote SQL explicitly and used sqlc to generate typed Go code against the PostgreSQL schema. That made database calls easier to inspect. He gave up automatic type sharing with Next.js and some ORM conveniences. Containers gave him control over networking and long-lived connections.",
    sources: [], next: ["preferred", "approach"]
  },
  regression: {
    ask: "What mistake did a coding agent make?",
    matches: "agent mistake|ai coding error|caught an ai bug|agent regression|silent regression|agent got wrong|ai generated bug|caught before merge",
    answer: "A coding agent changed shared request handling. The code compiled, but the change weakened a check that another module relied on. Some unusual requests would have been processed incorrectly. Cory’s review process, including CodeRabbit, Macroscope and his own inspection, caught it before the change reached the main branch.",
    sources: [], next: ["review", "lesson"]
  },
  lesson: {
    ask: "What did he learn from his own mistake?",
    matches: "engineering mistake|his own mistake|lesson learned|what did he learn|learned the hard way|a failure|what went wrong|what would he do differently",
    answer: "Early on with coding agents, Cory let a change span several files before writing down which behaviors had to stay the same. Side effects in nearby code took longer to untangle than the planning would have taken. Now he writes down contracts and edge cases, isolates work in Git worktrees and requires small, independently reviewed changes before signing off.",
    sources: [], next: ["regression", "agents"]
  },
  support: {
    ask: "How has he worked with customers?",
    matches: "support|customers|customer facing|integration|salesforce integration|api integrations|rest api|api work|api experience|zapier|on call|debugging|production issues|enterprise|customers|b2b|zendesk|salesforce|hubspot|pipedream|merger|tickets|teams|teamwork|collaboration",
    answer: "Cory has been on call for production API and integration issues affecting enterprise clients. He works with external engineers to reproduce failures and traces them using SQL Server and Snowflake. He also brought two companies into a single Zendesk environment handling roughly 6,000 tickets per month.",
    sources: ["resume"], next: ["incident", "initiative"]
  },
  amhr: {
    ask: "What did he research at AMHR?",
    matches: "amhr|what did he do at amhr|research|chain of thought|tree of thought|reasoning|survey|academic research|researcher|studies|research background|academic work",
    answer: "At AMHR, Cory compared single-pass responses with chain-of-thought and tree-of-thought reasoning and presented the findings to leadership. He also built a Next.js survey service with interactive tasks, stored responses, and filtering for invalid submissions.",
    sources: ["resume"], next: ["ai", "education"]
  },
  education: {
    ask: "Where did he study?",
    matches: "study|degree|where did he go to school|where did he go to college|what did he major in|major|university|education|college|usf|bachelor|computer science|school|graduated|graduate|alma mater|qualification",
    answer: "Cory earned a Bachelor of Science in Computer Science at the University of South Florida.",
    sources: ["resume"], next: ["experience", "projects"]
  },
  projects: {
    ask: "What has he built?",
    matches: "show me his work|projects|examples|what has he built|which apps has he made|what did he build|what kind of projects has he done|show me what you made|show projects|what has cory built|what have you built|portfolio|apps|what did you build|side project|personal project|demos|what has he made|what do you build|built anything|show me something|examples of his work",
    answer: "Try AccountCopilot to see an AI assistant explain a sample bill with citations, or open the Anime Tier List Generator to rearrange a watchlist and save the ranking to AniList. The projects show how Cory approaches both AI systems and interactive web apps.",
    sources: ["copilot", "anime"], next: ["copilot", "hackathon", "scoring"]
  },
  copilot: {
    ask: "How does AccountCopilot work?",
    matches: "accountcopilot|account copilot|copilot|show a project|favorite project|best project|personal favorite|featured project|flagship|favourite project|showcase|chatbot|chat bot|demo|nimbuscloud|assistant project|invoice|bill go up|invoices|support bot",
    answer: "Start with AccountCopilot. Ask why a sample invoice increased and it checks the account’s usage, looks up the billing policy, and cites the source. Open the trace to inspect each lookup. All accounts are fictional, so you can explore freely.",
    sources: ["copilot", "code"], next: ["isolation", "rag", "tests"]
  },
  isolation: {
    ask: "How is account data kept separate?",
    matches: "governance|auth|authorization|authentication|sensitive data|safeguard|access controls|isolation|tenant|tenancy|separate|permission|guardrail|access control|prevent|privacy|cross account|secure|security|leak|data safe|protect|how is account data kept separate|rbac|different accounts",
    answer: "AccountCopilot’s server gets the account from a signed session. The AI never chooses a tenant ID. Lookups are scoped to that account, and sensitive actions require an admin role and confirmation. Visitors can inspect the checks in the trace.",
    sources: ["code", "copilot"], next: ["rag", "tests"]
  },
  rag: {
    ask: "How are answers grounded?",
    matches: "how does it work under the hood|rag system|search approach|find information|answer from documents|retrieval|grounded|rag|vector search|embeddings|bm25|citations|accuracy|trace|trust|hallucination|knowledge base|verifies|verify|sources|hybrid search|technical details|architecture|under the hood",
    answer: "AccountCopilot combines keyword and vector search over help articles. Its backend checks citations against the passages it retrieved, and the trace shows the lookups, retrieval scores, and permission checks behind an answer.",
    sources: ["code", "copilot"], next: ["tests", "isolation"]
  },
  tests: {
    ask: "How did he test it?",
    matches: "evaluate|evaluations|evals|how did he verify it|tests pass|coverage|evaluation|automated checks|benchmark|tested|tests|testing|automated tests|quality|mock data|real data|sample data|46 cases|test it",
    answer: "Cory ran 46 deterministic AccountCopilot evaluation cases with a mock provider, covering tool calls, citations, refusals, and account isolation. The demo uses fictional account records. The evaluation suite and backend tests are in the repository.",
    sources: ["code"], next: ["isolation", "rag"]
  },
  ai: {
    ask: "What’s his AI experience?",
    matches: "ai|applied ai|ai experience|experience with llms|ai projects|ai engineering|ai background|work with ai|artificial intelligence|language models|llm|llms|generative ai|machine learning|experience with ai|intelligent|ai tools",
    answer: "Cory built AccountCopilot using Python, FastAPI, and a language model with account-scoped tools and verified citations. At Sonera he also evaluated a production document assistant, finding PDF citation errors. His earlier work at AMHR focused on language model reasoning.",
    sources: ["copilot", "resume"], next: ["agents", "outlook", "rag"]
  },
  agents: {
    ask: "How does he use coding agents?",
    matches: "agents|coding agent|t3 code|claude code|codex|cursor|antigravity|multi agent|agentic|ai native|ai coding|agent workflow|ai workflow|delivery workflow|parallel agents|worktrees|context engineering|model routing|how do you develop software|ai assisted development|how does he use ai to code",
    answer: "Cory defines what each change must do and how to test it. He uses reasoning models for tricky design and debugging work, then gives smaller tasks to faster agents on separate branches. For example, one can build an endpoint while another connects the interface. Cory owns the design and final approval.",
    technical: "Cory specifies contracts, invariants and acceptance tests, then isolates parallel work in Git worktrees. He uses reasoning models for design and debugging and faster agents for bounded implementation. His tools include T3 Code, Claude Code, Codex, Cursor and Antigravity. He retains control of schemas, service boundaries, security and final approval.",
    sources: ["resume"], next: ["review", "tools"]
  },
  review: {
    ask: "How does he check AI-generated code?",
    matches: "speed and quality|speed with quality|quality control|ensure quality|verification|independent review|code quality|code review|review process|coderabbit|code rabbit|macroscope|pre merge|merge checks|pull requests|ci cd|automated reviews|security review|technical debt|quality assurance|human sign off|ai generated code",
    answer: "Cory’s rule is “AI accelerates drafting, never accountability.” He keeps changes small, uses automated checks and gets independent reviews from CodeRabbit and Macroscope. Findings go back to the coding agent for fixes. Cory reviews sensitive changes himself and signs off on the final diff.",
    technical: "Cory checks strict types, API payloads, parameterized SQL and database constraints in small pull requests. CodeRabbit flags affected code and security risks. Macroscope checks for bugs and merge issues across the repository. He sends findings back for fixes, reruns checks and personally audits permissions, secrets, queries and external inputs.",
    sources: [], next: ["regression", "lesson"]
  },
  outlook: {
    ask: "How does he see AI changing engineering?",
    matches: "future of software engineering|future of ai|ai philosophy|views on ai|ai replacing programmers|ai replace developers|where is engineering headed|next five years|three to five years|system 1|system 2|research papers|deterministic checks|probabilistic",
    answer: "Cory expects code to get much cheaper to produce over the next three to five years. He thinks the skills that will matter most are picking the right problem, designing the system, checking results independently and debugging failures across layers. His research into fast and deliberate reasoning covered more than 80 papers on language models.",
    technical: "Cory sees a useful split between reasoning and enforcement. A language model can interpret a messy question. Typed contracts, state machines and tests can constrain what happens next. In AccountCopilot, for example, the server determines the account and checks the model’s citations.",
    sources: [], next: ["isolation", "amhr"]
  },
  tools: {
    ask: "Which AI tools does he use?",
    matches: "ai toolkit|ai tools|agent tools|ai tooling|agent tooling|model context protocol|mcp|hugging face|comfyui|ollama|n8n|wispr flow|google ai studio|local models|open weight models|voice dictation|docusign",
    answer: "Cory has prototyped MCP connections to Zendesk, Salesforce, DocuSign and SQL Server. He experiments with Ollama, Hugging Face models, ComfyUI and Google AI Studio. He also uses Wispr Flow to dictate specifications and n8n, Zapier and Pipedream for automation.",
    sources: [], next: ["agents", "review"]
  },
  anime: {
    ask: "What’s the tier list app?",
    matches: "anime tier list generator|anilist|anime|manga|tier list|tierlist|watchlist|rankings|ranking app|tiers|fun project|second project|other project|another project|other one|oauth",
    answer: "Cory worked on an Anime Tier List Generator that turns an AniList library into an interactive ranking. He added keyboard and drag-and-drop reordering, draft recovery, and an OAuth flow so the list owner can review changes and save them to AniList.",
    sources: ["anime", "resume"], next: ["scoring", "copilot"]
  },
  site: {
    ask: "How does this site work?",
    matches: "this site|website|this portfolio|this bot|this chatbot|this assistant|who built this page|how do you work|how were you built|what powers you|how do you answer questions|how are you hosted|who made you|how did you make this|how does this chat work",
    answer: "This portfolio is a static site on GitHub Pages. A serverless AI assistant answers free-form questions using Cory’s résumé and project notes. Suggested questions work in your browser, and a local classifier keeps chat available if the service is offline. Voice features depend on your browser.",
    sources: ["github"], next: ["copilot", "stack"]
  },
  scoring: {
    ask: "How does scoring work?",
    matches: "algorithm|scores|scoring|sort|ties|rebalancing|order|tier boundaries|ranking algorithm|drag and drop|score changes|how does scoring work|how does the tier list scoring algorithm work",
    answer: "AniList stores whole-number scores from 0 to 100. If you move a show between two tied entries, the app tries the smallest changes that preserve your order within the tier. Three 8s might become 8.2, 8.1, and 8.0. If there’s no room, the extra ordering stays in your browser.",
    sources: ["anime"], next: ["anime", "projects"]
  }
};
