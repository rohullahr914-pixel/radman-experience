export const profile = {
  name: "Rohullah Radman",
  legalName: "Rohullah Rezai",
  email: "rohullahr914@gmail.com",
  github: "https://github.com/rohullahr914-pixel",
  linkedin: "https://www.linkedin.com/in/rohullah-rezai-9b41923b7",
  bio: "I'm Rohullah Radman, a self-taught software developer, AI builder, and founder of Radman Labs. My work explores artificial intelligence, autonomous agents, immersive digital experiences, and practical software solutions.",
  journey:
    "I am passionate about transforming ambitious ideas into functional technology products through engineering, creativity, and entrepreneurship. My journey is driven by independent learning, experimentation, intellectual curiosity, and the ambition to build meaningful technology.",
};
const shots = (name, count) =>
  Array.from(
    { length: count },
    (_, i) => `/media/${name}-${String(i + 1).padStart(2, "0")}.webp`,
  );
export const projects = [
  {id:"darsai",repo:"Dars-Ai",apk:"https://github.com/rohullahr914-pixel/Dars-Ai/releases/download/v.1/DarsAI-v1.0.0.apk",name:"DarsAI",category:"Education & Dari Learning",status:"Android project",stack:["Android"],images:shots("darsai",3),description:"A Dari educational application bringing Grade 12 PDF textbooks, subject browsing, and learning progress into a focused mobile interface.",features:["Grade 12 textbook library","Subject browsing","Learning progress"]},
  {
    id: "rooh",
    repo: "RooH_Agent",
    live: "https://rooh-agent.vercel.app/",
    name: "RooH",
    category: "Experimental AI & Human-Computer Interaction",
    status: "Experiment",
    images: shots("rooh", 2),
    description:
      "An immersive holographic AI environment exploring the space between human intention and intelligent interfaces.",
    features: [
      "3D holographic interface",
      "Floating Media and Knowledge panels",
      "Gesture and voice interaction exploration",
    ],
  },
  {
    id: "radmio",
    repo: "RadMio",
    name: "RADMIO",
    category: "AI Workforce & Business Automation",
    status: "MVP",
    images: shots("radmio", 4),
    live: "https://radmio.vercel.app/",
    description:
      "An MVP workspace for business automation through intelligent agents for customer support, sales, and operations.",
    features: [
      "AI workforce dashboard",
      "Agent configuration interface",
      "Approval workflow interface",
    ],
  },
  {
    id: "soul-x",
    repo: "SoulX_AI",
    name: "Soul-X AI",
    category: "AI Personalities & Multi-Agent Systems",
    status: "Prototype",
    images: shots("soul-x", 4),
    live: "https://soul-x-ai.vercel.app/",
    description:
      "An exploration of simulated personalities, diverse perspectives, and multi-personality conversation rooms.",
    features: [
      "Personality discovery",
      "Themed room directory",
      "Custom AI mind interface",
    ],
  },
  {
    id: "promptos",
    repo: "promtOs",
    live: "https://promt-os.vercel.app/",
    name: "PromptOS",
    category: "AI Productivity & Prompt Engineering",
    status: "Prototype",
    images: shots("promptos", 4),
    description:
      "A focused workspace for turning rough ideas into structured, reusable AI instructions for professional workflows.",
    features: [
      "Strategic, execution, and system prompt modes",
      "Prompt generation interface",
      "Reusable instruction workflows",
    ],
  },
  {
    id: "sarchashma",
    repo: "SARCHASHMA-_BROTHERS",
    name: "Sarchashma Brothers",
    category: "Commercial Web Development",
    status: "Website",
    images: shots("sarchashma", 3),
    live: "https://sarchashma-brothers-qwxs.vercel.app/",
    description:
      "A multilingual commercial website presenting an Afghan wholesale apple supplier, from sourcing and packaging to distribution.",
    features: [
      "Product presentation",
      "Ordering process",
      "Commercial inquiries",
    ],
  },
  {
    id: "auto-top",
    repo: "Auto-top-parts",
    name: "Auto Top Parts",
    category: "Automotive E-commerce",
    status: "Website",
    images: [],
    live: "https://auto-top-parts.vercel.app/",
    description:
      "A commercial website for an automotive parts business, applying full-stack development to a focused online business presence.",
    features: [],
  },
  {
    id: "hesabko",
    name: "HesabKo",
    category: "Android Finance Application",
    status: "Android release",
    stack: ["Android"],
    images: [],
    repo: "HesabKo-Android",
    apk: "https://github.com/rohullahr914-pixel/HesabKo-Android/releases/download/v1.0.0/HesabKo-v1.4-release.13.apk",
    description:
      "A free offline accounting application for Afghan shopkeepers, as described in its public repository.",
    features: [],
  },
  {
    id: "emroz",
    name: "EmroZ",
    category: "Productivity & Daily Goal Tracking",
    status: "Android release",
    stack: ["Android"],
    images: shots("emroz", 2),
    repo: "EmroZ",
    apk: "https://github.com/rohullahr914-pixel/EmroZ/releases/download/Emroz.1/Emrooz.apk",
    description:
      "A mobile application for organizing daily goals, scheduling tasks, and following progress.",
    features: ["Daily goal interface", "Task scheduling", "Progress overview"],
  },
  {
    id: "origin",
    name: "Origin",
    category: "AI Business Assistant",
    status: "Active development",
    stack: ["Android", "Groq API", "AI streaming", "Markdown rendering"],
    images: shots("origin", 3),
    repo: "ORIGIN-APP",
    apk: "https://github.com/rohullahr914-pixel/ORIGIN-APP/releases/download/v.3/ORIGIN-AI-Android-v0.3.apk",
    description:
      "An AI business assistant exploring idea development, business planning, and entrepreneurial workflows.",
    features: [
      "Idea workspace",
      "AI conversation interface",
      "Business studio",
    ],
  },
  {
    id: "yekta",
    repo: "Yekta-AI",
    name: "Yekta AI",
    category: "Conversational Artificial Intelligence",
    status: "Experiment",
    images: [],
    description:
      "A responsive AI chat application with conversation history, consent-based memory, and streamed responses through Groq.",
    features: [],
  },
];
// Nine supplied posters have their own embedded titles; preserve their native 3:4 proportions.
const posterIds = new Set(['hesabko','emroz','sarchashma','auto-top','soul-x','promptos','darsai','rooh','radmio']);
projects.forEach(project => {
  if (posterIds.has(project.id)) {
    project.poster = `/media/cards/${project.id}.webp`;
    project.artworkAspect = 0.75;
    project.hasEmbeddedTitle = true;
  }
});
export const projectRepositoryUrl = project => project.repo ? `${profile.github}/${project.repo}` : undefined;
export const projectDestination = project => project.live || projectRepositoryUrl(project);

export const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Three.js"],
  Backend: [
    "Node.js",
    "REST APIs",
    "Backend development",
    "Prisma", "Supabase", "SQL databases",
  ],
  "Artificial intelligence": [
    "LLM integration",
    "AI agents",
    "AI automation",
    "Prompt engineering",
    "Conversational AI",
  ],
  Development: [
    "Git",
    "GitHub",
    "Full-stack development",
    "Web applications",
    "Mobile applications",
  ],
};
export const credentials = [
  {
    date: "July 2024",
    name: "NeuroFive Solutions",
    detail: "Full Stack Web Development Virtual Internship",
    image: "/media/credential-neurofive.webp",
  },
  {
    date: "June 2026",
    name: "Koweex Developers",
    detail: "Professional membership · Full Stack Developer",
    image: "/media/credential-koweex.webp",
  },
  {
    date: "April–August 2026",
    name: "Ayaz Muhammadi Technology Services Company",
    detail:
      "AI Engineering, Innovation & Entrepreneurship · Certificate of Achievement",
    image: "/media/credential-ai.webp",
  },
  {
    date: "October 2026",
    name: "NexByte",
    detail:
      "Certificate of Employment · One year of Full Stack Developer experience",
    image: "/media/credential-nexbyte.webp",
  },
  {
    date: "December 7, 2026",
    name: "Professional recommendation",
    detail:
      "Haris Muhammadi · Software Engineer and Former Instructor. Recognizes independent learning, technical creativity, problem-solving, and entrepreneurial potential. Full letter is private.",
  },
];

export const biography = [
  "I’m Rohullah Radman, also known as Rohullah Rezai: an 18-year-old self-taught full-stack developer, AI builder, and founder of Radman Labs based in Kabul, Afghanistan. I learn by building—turning questions into prototypes, testing ideas, and refining software through practical experience.",
  "My path combines independent study with professional collaboration. I completed a virtual full-stack web development internship with NeuroFive Solutions in the July 2024 cohort and gained one year of full-stack development experience at NexByte, working with a team on software delivery. In 2026, I completed Grade 12 at Abdul Rahim Shahid High School; my official graduation certificate is expected in 2027.",
  "I work across React and Next.js interfaces, Node.js services, SQL databases, Prisma, and Supabase. My AI work includes OpenAI and Groq integrations, streaming conversations, intelligent agents, automation, and Telegram bots. Android products and Three.js experiences give me room to explore how people interact with software beyond a conventional web page.",
  "At Radman Labs, founded in 2026, I develop AI-first ideas for business operations, education, and everyday productivity. RADMIO explores an AI workforce for support, sales, and operations; Soul-X AI explores conversations with distinct personalities. Origin, EmroZ, HesabKo, and DarsAI reflect the same interest in useful tools grounded in real needs.",
  "My AI engineering, innovation, and entrepreneurship projects received recognition from Ayaz Muhammadi Technology Services after evaluation between April and August 2026. I also participated in the Create AI Agents competition in Dubai; the participation certificate remains pending. These experiences encourage me to keep improving my engineering judgment and product thinking.",
  "My philosophy is to stay curious, take responsibility for learning, and let working products demonstrate progress. I want to study computer science and artificial intelligence, deepen my technical foundations, and grow Radman Labs into a sustainable technology venture that creates meaningful opportunities."
];
export const journey = [
  ["Independent learning", "Self-directed study through online resources and practical projects in programming, web development, and applied AI."],
  ["July 2024 · NeuroFive Solutions", "Virtual Full Stack Web Development internship, July 2024 cohort: practical experience building for the web."],
  ["Professional experience · NexByte", "One year as a Full Stack Developer, combining software development, team collaboration, and project delivery. Employment certificate issued 5 October 2026."],
  ["April–August 2026 · Project recognition", "AI engineering, software development, innovation, and entrepreneurship projects evaluated by Ayaz Muhammadi Technology Services."],
  ["June 2026 · Professional community", "Joined Koweex Developers as a full-stack developer. Membership certificate dated 10 June 2026."],
  ["2026 · Education", "Completed Grade 12 at Abdul Rahim Shahid High School in Kabul. Official graduation certificate expected in 2027."],
  ["AI competition · Dubai", "Participant in Create AI Agents. Participation certificate pending according to organizer correspondence; no competition award is claimed."],
  ["Product development", "Building web, Android, and AI products: from Dari learning and daily planning to accounting, venture planning, and intelligent automation."],
  ["2026–present · Radman Labs", "Founded an independent AI product studio to develop, prototype, and design products including RADMIO and Soul-X AI."],
  ["The next horizon", "Undergraduate study in computer science and AI, stronger engineering foundations, and sustainable technology ventures built around practical needs."]
];
export const socialItems = [
 ['instagram','Instagram','@radman_labs','https://instagram.com/radman_labs','Follow Radman Labs and its evolving product work.'],
 ['tiktok','TikTok','@rohulah2008','https://www.tiktok.com/@rohulah2008','Explore Rohullah’s short-form creative and technology content.'],
 ['youtube','YouTube','@rohullahrezai007','https://youtube.com/@rohullahrezai007','Beyond the Ordinary: Rohullah’s video channel.'],
 ['x','X','@Rohullah1073559','https://x.com/Rohullah1073559','Connect with Rohullah and follow his updates.']
].map(([id,title,handle,url,description])=>({id:'social-'+id,platform:id,title,description, date:handle,url,device:'monitor',frontTexture:'/media/social-'+id+'.webp',paintedFrontTexture:'/media/social-'+id+'.webp'}));
export const resumes = ['Professional','Academic','Founder'].map(name=>({name:name+' '+(name==='Founder'?'Profile':'CV'), date:'December 2026', detail:'Three-page '+name.toLowerCase()+' resume · experience, selected projects, and credentials.', image:'/media/'+name+'_CV-1.webp', document:'/documents/'+name+'_CV.pdf', pages:Array.from({length:3},(_,i)=>'/media/'+name+'_CV-'+(i+1)+'.webp'), category:'Resumes'}));
const files = {
 'NeuroFive Solutions':['NeuroFive_Certificate_2024',1,'Professional experience'],
 'NexByte':['NexByte_Certificate',1,'Professional experience'],
 'Koweex Developers':['Rohullah_Membership_Documments',2,'Certifications'],
};
credentials.forEach(c=>{const f=files[c.name]; if(f){c.document='/documents/'+f[0]+'.pdf';c.pages=Array.from({length:f[1]},(_,i)=>'/media/'+f[0]+'-'+(i+1)+'.webp');c.category=f[2];}else if(c.image){c.document='/documents/AI_Certificate.webp';c.pages=[c.image];c.category='Achievements';}});
