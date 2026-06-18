// ============================================================
//  ✏️  SKILLS SECTION — add/edit skill groups and tools
// ============================================================

// Skill groups with progress bars
// color: hex color for that group
// pct: proficiency 0–100
export const skillGroups = [
  {
    label: "Languages",
    color: "#38bdf8",
    skills: [
      { name: "Python", pct: 92 },
      { name: "JavaScript", pct: 85 },
      { name: "SQL", pct: 80 },
      { name: "C#", pct: 75 },
      { name: "Java", pct: 88 },
      { name: "C++", pct: 85 },
    ],
  },

  {
    label: "AI & Data",
    color: "#818cf8",
    skills: [
      { name: "Machine Learning", pct: 82 },
      { name: "Deep Learning", pct: 78 },
      { name: "Generative AI", pct: 85 },
      { name: "Agentic AI", pct: 85 },
      { name: "Data Analysis", pct: 80 },
      { name: "Prompt Engineering", pct: 88 },
    ],
  },

  {
    label: "Tools & Frameworks",
    color: "#34d399",
    skills: [
      { name: "LangChain", pct: 85 },
      { name: "PyTorch", pct: 80 },
      { name: "TensorFlow/Keras", pct: 78 },
      { name: "Hugging Face", pct: 82 },
      { name: "NumPy / Pandas", pct: 85 },
      { name: "Scikit-Learn", pct: 82 },
    ],
  },
];
// Small chips shown below the skill cards
export const tools = [
  // "Git", "VS Code", "Jupyter", "Linux",
  // "REST APIs", "SQL", "PyTorch", "OpenAI API",
];
