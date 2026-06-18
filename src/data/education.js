// ============================================================
//  ✏️  EDUCATION SECTION — add as many entries as you want
// ============================================================
// highlight: true  → sky-blue card styling (use for your main degree)
// gpa:             → shown as a big stat block (optional)
// points:          → bullet list (optional, used instead of gpa)

const education = [
  {
    id: 1,
    emoji: "🏛️",
    logo: "/portfolio/images/qassim-logo.png",
    school: "Qassim University",
    degree: "Bachelor's Degree in Computer Science",
    period: "2022 – 2026",
    badge: "Recent Graduate",
    highlight: false,
    gpa: "4.95 / 5.00",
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

  // ── Add more entries below ──────────────────────────────
  // {
  //   id: 3,
  //   emoji: "📚",
  //   school: "Another Institution",
  //   degree: "Course / Certificate Name",
  //   period: "2023",
  //   badge: "Completed",
  //   highlight: false,
  //   points: ["Learned X.", "Built Y."],
  // },
];

export default education;
