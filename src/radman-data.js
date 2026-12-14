export const profile = {
  name: "Rohullah Radman",
  legalName: "Rohullah Rezai",
  email: "fsscorozal@gmail.com",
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
  {
    id: "rooh",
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
    name: "Auto Top Parts",
    category: "Automotive E-commerce",
    status: "Website",
    images: [],
    live: "https://auto-top-parts.vercel.app/",
    description:
      "An automotive parts web project. Further implementation details are pending verification.",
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
    name: "Yekta AI",
    category: "Conversational Artificial Intelligence",
    status: "Experiment",
    images: [],
    description:
      "An AI assistant project focused on conversational experiences and intelligent interactions.",
    features: [],
  },
  {
    id: "rhlx",
    name: "RHLX: Alpine Drive",
    category: "3D Android Game Development",
    status: "Experiment",
    images: [],
    description: "An experimental 3D mobile racing game.",
    features: [],
  },
];
export const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Three.js"],
  Backend: [
    "Node.js",
    "REST APIs",
    "Backend development",
    "Database integration",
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
