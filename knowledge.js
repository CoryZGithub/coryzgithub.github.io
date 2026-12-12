// Public facts only. Each response carries its own supporting links and follow-ups.
export const links = {
  resume: ["Résumé (PDF)", "/Cory-Zastoupil-Resume.pdf"],
  email: ["Email Cory", "mailto:coryzast@gmail.com"],
  phone: ["Call Cory", "tel:+17012903882"],
  linkedin: ["LinkedIn", "https://www.linkedin.com/in/cory-zastoupil/"],
  github: ["GitHub", "https://github.com/CoryZGithub"],
  copilot: ["Try AccountCopilot", "https://coryzgithub.github.io/accountcopilot/"],
  code: ["Source code", "https://github.com/CoryZGithub/accountcopilot"],
  anime: ["Try the tier list", "https://anime-tierlist-generator.onrender.com/"],
};

export const facts = {
  bio: {
    ask: "Who is Cory?",
    matches: "who is cory|who are you|tell me about yourself|about him|about cory|summarize cory|introduce yourself|introduction|background|overview|elevator pitch|what do you do|what does he do|what does cory do|what kind of work does cory do|what does he do for a living|what is his profession|what is his specialty|give me a summary|describe him|who is this guy|who am i talking to|cory zastoupil|tell me about you",
    answer: "Cory Zastoupil is a full-stack software engineer in Tampa, Florida. At Sonera he automated billing and data enrichment, saving over 40 hours of manual work each week. He also built AccountCopilot, an AI assistant that explains sample invoices and shows the evidence.",
    sources: ["resume", "copilot"], next: ["experience", "stack", "projects"]
  },
  location: {
    ask: "Where is Cory based?",
    matches: "where do you live|where in the world|what part of the country|where is he from|where does he live|where is he|where is cory based|where are you|located|location|live in|tampa|florida|city|timezone|time zone|based in",
    answer: "Cory is based in Tampa, Florida, in the Eastern time zone. For questions about a particular office or work arrangement, you can reach him directly.",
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
    matches: "new job|opportunities|relocate|open to roles|contract|freelance|looking for|availability|looking for work|what kinds of roles|job search|open to a job|open to new jobs|open to work|available|hiring|hire him|hire cory|for hire|remote|onsite|on site|relocation|start date|notice period|start work|new roles|salary|compensation|sponsorship|work authorization|visa",
    answer: "Cory is open to conversations about software engineering roles. His work spans full-stack development, applied AI, and automation. He hasn’t published a start date, compensation range, or work arrangement here. Ask him directly about the details of a role.",
    sources: ["email", "linkedin"], next: ["hire", "contact"]
  },
  hire: {
    ask: "Why hire Cory?",
    matches: "why hire you|why hire cory|why should i hire|why should we hire|why cory|why him|good fit|stand out|strength|unique|proud of|best achievement|biggest achievement|career highlight|accomplishment|impress|impact|success|most impressive|strongest|what makes you|what makes him a great developer|what sets him apart|how is he different|strong candidate|value to our team|biggest win|biggest challenge|hardest problem|most proud|sell me|good candidate|qualified",
    answer: "Cory has built software and supported the people using it. At Sonera, he took a manual process across four vendors and automated it, cutting turnaround from hours to minutes and saving 40+ hours a week. AccountCopilot shows how he applies that same attention to customer questions in an AI product.",
    sources: ["resume", "copilot"], next: ["billing", "stack", "contact"]
  },
  stack: {
    ask: "What’s his tech stack?",
    matches: "tech stack|technology stack|your stack|languages|frameworks|code stack|what tech|what does he know|what can you code|what is he good at|what does he work with|tools does he use|skills|programming|technologies|code in|coding|expertise|proficient|typescript|javascript|react|nextjs|next js|python|c#|.net|java|fastapi|frontend|front end|backend|back end|full stack|nodejs|express|databases|sql|docker|aws|azure|cloud experience|technical skills|tech does",
    answer: "Cory works with TypeScript and React on the frontend, C# and .NET for production automation, and Python and FastAPI for AI services. He’s used SQL Server and Azure at Sonera, SQLite for AccountCopilot, and Node.js and Express for the tier list app.",
    sources: ["resume", "github"], next: ["billing", "copilot", "anime"]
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
    answer: "Cory automated data enrichment and billing across four vendors and 20 job types using C#/.NET, TypeScript, React, SQL Server, and Azure. The pipeline runs about 400 jobs a month and reconciles 100 accounts. It saves over 40 hours per week and cuts turnaround from up to several hours to minutes.",
    sources: ["resume"], next: ["support", "copilot", "contact"]
  },
  support: {
    ask: "How has he worked with customers?",
    matches: "support|customers|customer facing|integration|salesforce integration|api integrations|rest api|api work|api experience|zapier|on call|debugging|production issues|enterprise|customers|b2b|zendesk|salesforce|hubspot|pipedream|merger|tickets|teams|teamwork|collaboration",
    answer: "Cory has been on call for production API and integration issues affecting enterprise clients. He works with external engineers to reproduce failures and traces them using SQL Server and Snowflake. He also brought two companies into a single Zendesk environment handling roughly 6,000 tickets per month.",
    sources: ["resume"], next: ["billing", "hire"]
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
    sources: ["copilot", "anime"], next: ["copilot", "scoring", "profiles"]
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
    sources: ["copilot", "resume"], next: ["rag", "tests", "agents"]
  },
  agents: {
    ask: "How does he use coding agents?",
    matches: "agents|coding agent|t3 code|claude code|codex|multi agent|agentic|ai native|ai coding|agent workflow|ai workflow|delivery workflow",
    answer: "Cory breaks a feature into tasks with a defined scope and context. He uses coding agents on isolated branches and brings the changes together through reviewable GitHub pull requests. His tools include T3 Code, Claude Code, and Codex CLI.",
    sources: ["resume"], next: ["projects", "experience"]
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
