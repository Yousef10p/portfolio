// ============================================================
//  ✏️  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
// ============================================================

export const ME = {
  name: "Yousef",
  role: "Computer Science Graduate",
  gpa: "4.97 / 5.00",
  university: "Qassim University",
  bio: "Fresh Computer Science graduate passionate about Software Development and Artificial Intelligence. I enjoy building practical applications, tackling complex challenges, and continuously expanding my knowledge through hands-on projects and learning",

  // 🔗 YOUR LINKS — update all four
  email:    "your.email@example.com",
  phone:    "+966 XX XXX XXXX",
  linkedin: "https://linkedin.com/in/yourusername",
  github:   "https://github.com/yourusername",

  // 📄 Place your CV file in the /public folder as "cv.pdf"
  cvFile: "/cv.pdf",
};

export const SKILLS = [
  { label: "Languages", color: "#38bdf8", skills: [
    { name: "Python",     pct: 90 },
    { name: "JavaScript", pct: 82 },
    { name: "C#",         pct: 75 },
  ]},
  { label: "AI & ML", color: "#818cf8", skills: [
    { name: "Machine Learning", pct: 80 },
    { name: "Data Analysis",    pct: 78 },
    { name: "Deep Learning",    pct: 70 },
  ]},
  { label: "Tools", color: "#34d399", skills: [
    { name: "React",        pct: 80 },
    { name: "Git & GitHub", pct: 85 },
    { name: "NumPy/Pandas", pct: 80 },
  ]},
];

export const TOOLS = ["Git", "VS Code", "Jupyter", "Linux", "REST APIs", "SQL", "PyTorch", "OpenAI API"];

export const PROJECTS = [
  {
    id: 1, emoji: "💬",
    title: "Chat Applications",
    desc: "Real-time chat with authentication, private messaging, and group chats.",
    tech: ["Python", "JavaScript", "WebSocket", "React"],
    tag: "Web",
    github: "https://github.com/yourusername/chat-app",  // ← your repo
    demo: null,                                            // ← or "https://your-demo.com"
    color: "#38bdf8",
  },
  {
    id: 2, emoji: "📊",
    title: "Data Analysis Project",
    desc: "Data pipeline with cleaning, visualization, and statistical insights.",
    tech: ["Python", "Pandas", "Matplotlib"],
    tag: "Data",
    github: "https://github.com/yourusername/data-analysis",
    demo: null,
    color: "#818cf8",
  },
  {
    id: 3, emoji: "🤖",
    title: "Machine Learning Project",
    desc: "End-to-end ML pipeline: feature engineering, training, and evaluation.",
    tech: ["Python", "Scikit-learn", "TensorFlow"],
    tag: "ML",
    github: "https://github.com/yourusername/ml-project",
    demo: null,
    color: "#34d399",
  },
  {
    id: 4, emoji: "🧠",
    title: "AI Project",
    desc: "Real-world AI solution built during the Oxford AI Intensive Program.",
    tech: ["Python", "PyTorch", "NLP"],
    tag: "AI",
    github: "https://github.com/yourusername/ai-project",
    demo: null,  // ← add demo link if you have one
    color: "#f472b6",
  },
  {
    id: 5, emoji: "🌐",
    title: "Portfolio Website",
    desc: "This portfolio — built with React, Tailwind CSS, and Framer Motion.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    tag: "Web",
    github: "https://github.com/yourusername/portfolio",
    demo: "https://yourusername.github.io",
    color: "#fb923c",
  },
  {
    id: 6, emoji: "🚀",
    title: "Future Projects",
    desc: "New work in development — AI, full-stack, and open-source contributions.",
    tech: ["TBD"],
    tag: "Soon",
    github: "https://github.com/yourusername",
    demo: null,
    color: "#475569",
    soon: true,
  },
];
