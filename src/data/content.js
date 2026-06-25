// ============================================================
//  ✏️  PORTFOLIO CONTENT — one file to rule them all
//  Edit any section below and the UI updates automatically.
// ============================================================


// ── Personal Info ────────────────────────────────────────────
// Used in: Hero, About, Contact, Footer
export const me = {
  name:       "Yousef",
  role:       "Computer Science Graduate",
  gpa:        "4.97 / 5.00",
  university: "Qassim University",
  bio:        "Fresh First Honors Computer Science graduate passionate about Software Development and Artificial Intelligence. I enjoy building practical applications, tackling complex challenges, and continuously expanding my knowledge through hands-on projects and learning",

  email:    "yousef.alogiley@gmail.com",
  phone:    "+966 55 315 4794",
  linkedin: "https://www.linkedin.com/in/yousef-alogiely-29389b283/",
  github:   "https://github.com/Yousef10p",
  photo:    "/portfolio/images/photo.png",

  // Drop your CV in /public/ and set the path below:
  cvFile: "/portfolio/Resume.pdf",
};


// ── About Section ─────────────────────────────────────────────
// cards: 4 highlight boxes shown below the bio
// interests: tag chips shown at the bottom
export const about = {
  cards: [
    { emoji: "🎓",  label: "Degree",     value: "B.Sc. Computer Science" },
    { emoji: "🏛️", label: "University", value: "Qassim University", logo: "/portfolio/images/qassim-logo.png" },
    { emoji: "🥇",  label: "GPA",        value: "4.97 / 5.00" },
    { emoji: "🏅",  label: "Honors",     value: "First Honors", sub: "مرتبة الشرف الأولى" },
    { emoji: "🧠",  label: "Program",    value: "Oxford AI",        logo: "/portfolio/images/oxford-logo.svg" },
  ],
  interests: [
    "Software Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Analysis",
    "Generative AI",
  ],
};


// ── Education Section ─────────────────────────────────────────
// highlight: true → sky-blue card styling (main degree)
// gpa:             → shown as a big stat block
// points:          → bullet list (use instead of gpa)
// logo:            → path to logo image in /public/images/
export const education = [
  {
    id: 1,
    emoji: "🏛️",
    logo: "/portfolio/images/qassim-logo.png",
    school: "Qassim University",
    degree: "Bachelor's Degree in Computer Science",
    period: "2022 – 2026",
    badge: "First Honors",
    highlight: true,
    gpa: "4.97 / 5.00",
    honors: { icon: "🏅", text: "Graduated with First Honors (مرتبة الشرف الأولى)" },
  },
  {
    id: 2,
    emoji: "🎓",
    logo: "/portfolio/images/oxford-logo.svg",
    school: "Oxford Intensive AI Summer Program",
    degree: "Artificial Intelligence — Intensive Training",
    period: "2026",
    badge: "Current",
    highlight: false,
    points: [
      "Intensive AI & ML training program.",
      "Practical projects and workshops.",
      "Hands-on AI applications.",
    ],
  },
];


// ── Experience Section ────────────────────────────────────────
// type:   label shown on the card (e.g. "Internship", "Program")
// color:  accent color for the card
// points: bullet list of responsibilities/achievements
export const experience = [
  {
    id: 1,
    emoji: "",
    type: "Program",
    year: "2026",
    title: "Oxford Intensive AI Program",
    role: "AI Program Participant",
    color: "#818cf8",
    points: [
      "Participated in an intensive AI training program at Oxford University.",
      "Worked on hands-on AI and Machine Learning projects with real-world applications.",
      "Applied AI concepts including neural networks, NLP, computer vision, and Generative AI.",
      "Developed problem-solving and analytical thinking skills.",
      "Collaborated on team-based technical AI-focused projects.",
    ],
  },
  {
    id: 2,
    emoji: "",
    type: "Internship",
    year: "2025/2026",
    title: "KAUST (King Abdullah University of Science and Technology)",
    role: "AI Intern",
    color: "#38bdf8",
    points: [
      "Successfully completed a comprehensive AI program structured in three phases: Mathematical Foundations, Machine Learning, and Advanced Computer Vision.",
      "Strengthened analytical and quantitative skills through intensive training in statistics, probability, linear algebra, and optimization concepts.",
      "Designed and evaluated Machine Learning models on real-world datasets, gaining practical experience in the end-to-end ML workflow.",
      "Built Computer Vision applications using modern deep learning approaches, including image processing, classification, and model deployment concepts.",
    ],
  },
];


// ── Skills Section ────────────────────────────────────────────
// skillGroups: each group gets its own card with icon chips
//   color: accent color for the category header/border
//   skills: just add/remove { name } entries — icons are auto-matched in Skills.jsx
export const skillGroups = [
  {
    label: "Languages",
    color: "#38bdf8",
    skills: [
      { name: "Python"     },
      { name: "JavaScript" },
      { name: "SQL"        },
      { name: "C#"         },
      { name: "Java"       },
      { name: "C++"        },
    ],
  },
  {
    label: "AI & Data",
    color: "#818cf8",
    skills: [
      { name: "Machine Learning"   },
      { name: "Deep Learning"      },
      { name: "Generative AI"      },
      { name: "Agentic AI"         },
      { name: "Data Analysis"      },
      { name: "Prompt Engineering" },
    ],
  },
  {
    label: "Tools & Frameworks",
    color: "#34d399",
    skills: [
      { name: "LangChain"        },
      { name: "PyTorch"          },
      { name: "TensorFlow/Keras" },
      { name: "Hugging Face"     },
      { name: "NumPy / Pandas"   },
      { name: "Scikit-Learn"     },
    ],
  },
];

export const tools = [
  // "Git", "VS Code", "Jupyter", "Linux", "REST APIs"
];


// ── Projects Section ──────────────────────────────────────────
// tag:    must match one entry in projectTags below
// image:  path to screenshot in /public/images/ (or external URL)
//         use null to fall back to the emoji display
// github: repo URL — use "#" if not ready
// demo:   live demo URL — use null if none
// soon:   true adds a "Soon" badge
// color:  accent color for the card
export const projectTags = ["All", "AI", "Software Development", "Soon"];

export const projects = [
  {
    id: 1,
    emoji: "🧠",
    image: "/portfolio/images/ddpm.png",
    title: "DDPM Face Generation From Scratch",
    desc: "Built a Denoising Diffusion Probabilistic Model (DDPM) from scratch using PyTorch to generate human faces. Implemented the complete diffusion pipeline, including the noise schedule, U-Net architecture, training loop, and reverse sampling process without using pre-trained models or diffusion frameworks.",
    tech: ["Python", "PyTorch", "Computer Vision", "Deep Learning", "DDPM"],
    tag: "AI",
    github: "https://github.com/Yousef10p/Diffusion-Model",
    demo: "diffusionya.streamlit.app",
    color: "#8b5cf6",
  },
  {
    id: 2,
    emoji: "🎭",
    image: "/portfolio/images/GAN.png",
    title: "GAN Face Generation",
    desc: "Developed a Generative Adversarial Network (GAN) from scratch using PyTorch to generate realistic human faces. Implemented custom Generator and Discriminator models, trained on thousands of images, and deployed a live web application for interactive face generation.",
    tech: ["Python", "PyTorch", "Generative AI", "GAN", "Computer Vision"],
    tag: "AI",
    github: "https://github.com/Yousef10p/GAN-CGAN",
    demo: "https://gan-cgan-ya.streamlit.app",
    color: "#ec4899",
  },
  {
    id: 3,
    emoji: "",
    image: "/portfolio/images/DAL.gif",
    title: "Shemagh Compliance Detection",
    desc: "Built an AI-powered compliance monitoring system using YOLO and custom post-processing logic to determine whether individuals are wearing a Shemagh. Implemented object detection, spatial reasoning, and coverage-based validation to improve classification accuracy in real-world scenarios.",
    tech: ["Python", "YOLO", "PyTorch", "OpenCV", "NumPy"],
    tag: "AI",
    github: "https://github.com/Yousef10p/Dal-Shemagh-Challenge",
    demo: null,
    color: "#0ea5e9",
  },
  {
    id: 4,
    emoji: "",
    image: "/portfolio/images/dreamT.png",
    title: "DreamTales",
    desc: "Built a multi-modal Generative AI application that transforms user prompts into complete storytelling experiences. Integrated language models, AI-generated imagery, and audio narration to create interactive stories that users can read, watch, and listen to in real time.",
    tech: ["Python", "Generative AI", "LLMs", "Text-to-Speech", "Hugging Face"],
    tag: "Generative AI",
    github: "https://github.com/Yousef10p/DreamTales",
    demo: "https://huggingface.co/spaces/US10F/DreamTales",
    color: "#8b5cf6",
  },
  {
    id: 5,
    emoji: "💬",
    image: "/portfolio/images/AC.png",
    title: "AuraChat",
    desc: "Built a real-time full-stack chat platform featuring secure user authentication, instant messaging, image sharing, notifications, profile management, and online status tracking. Leveraged WebSockets with Flask-SocketIO to enable low-latency communication and a modern messaging experience.",
    tech: ["Flask", "Python", "Flask-SocketIO", "SQLite", "JavaScript"],
    tag: "Software Development",
    github: "https://github.com/Yousef10p/AuraChat",
    demo: null,
    color: "#22c55e",
  },
  {
    id: 6,
    emoji: "🐍",
    image: "/portfolio/images/DQN.png",
    title: "Snake AI — Deep Q-Learning",
    desc: "Developed an AI-powered Snake game where a Deep Q-Network (DQN) agent learns to play autonomously through reinforcement learning. Implemented experience replay, epsilon-greedy exploration with decay, checkpoint saving and resuming, and live training visualization. Built the game environment with Pygame and trained a neural network using PyTorch to optimize gameplay decisions based on environmental state observations.",
    tech: ["Python", "PyTorch", "Pygame", "NumPy", "Matplotlib"],
    tag: "AI",
    github: "https://github.com/Yousef10p/Snake-Game-DQN",
    demo: null,
    color: "#8b5cf6",
  },
  {
    id: 7,
    emoji: "",
    image: "/portfolio/images/WATHEEQ.png",
    title: "WATHEEQ",
    desc: "Graduation project focused on automating cybersecurity compliance auditing using AI and Retrieval-Augmented Generation (RAG). Developed an intelligent platform that evaluates enterprise policies against regulatory frameworks such as NCA, SAMA, and ECC through hybrid retrieval, advanced reasoning, and automated compliance analysis. Designed a scalable Map–Reduce architecture capable of processing large documents, generating traceable audit reports, compliance scores, violation detection, and actionable recommendations.",
    tech: ["Python", "LangChain", "OpenAI GPT-4o", "FAISS", "BM25", "RAG", "FastAPI"],
    tag: "AI",
    github: "https://github.com/Yousef10p/WATHEEQ",
    demo: "https://watheeq.fuzte.com/",
    color: "#0ea5e9",
  },
  {
    id: 8,
    emoji: "",
    image: "/portfolio/images/naqa.png",
    title: "Naqa - Prayer Times App",
    desc: "Developed a React-based prayer times application that provides accurate daily prayer schedules, sunrise, midnight, and the last third of the night based on the user's location. Implemented real-time countdowns for upcoming prayer events, elapsed-time tracking for recent prayers, and a collection of Islamic supplications and adhkar. Integrated external APIs to ensure precise prayer calculations according to regional settings and calculation methods.",
    tech: ["React", "JavaScript", "REST API", "Bootstrap", "CSS", "Boxicons"],
    tag: "Software Development",
    github: "https://github.com/Yousef10p/Naqa",
    demo: "https://yousef10p.github.io/Naqa/",
    color: "#14b8a6",
  },
  {
    id: 9,
    emoji: "🩺",
    image: "/portfolio/images/penumo.png",
    title: "PneumoScan",
    desc: "Developed a deep learning model for pneumonia detection from chest X-ray images using EfficientNetB3. Leveraged transfer learning with ImageNet-pretrained weights and fine-tuned the network on a pneumonia dataset to perform binary classification between Normal and Pneumonia cases. Built an interactive Streamlit application that allows users to upload X-ray images and receive predictions with confidence scores, demonstrating the practical application of AI in medical image analysis.",
    tech: ["Python", "TensorFlow", "Keras", "EfficientNetB3", "Streamlit", "Deep Learning"],
    tag: "AI",
    github: "https://github.com/Yousef10p/PneumoNet/tree/main",
    demo: "https://pneumonet-yousefalogiely.streamlit.app/",
    color: "#ef4444",
  },
];
