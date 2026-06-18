// ============================================================
//  ✏️  PROJECTS SECTION — add/edit/remove projects freely
// ============================================================
// tag:    used by the filter buttons (must match one in the tags list below)
// github: link to your repo  — use "#" if not ready
// demo:   link to live demo  — use null if none
// soon:   true adds a "Soon" badge to the card
// color:  accent color for the card

const projects = [
{
  id: 1,
  emoji: "🧠",
  image: "https://placehold.co/400x180/8b5cf6/ffffff?text=DDPM",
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
  image: "https://placehold.co/400x180/ec4899/ffffff?text=GAN",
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
  emoji: "⚖",
  image: "https://placehold.co/400x180/0ea5e9/ffffff?text=Shemagh",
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
  emoji: "🌙",
  image: "https://placehold.co/400x180/8b5cf6/ffffff?text=DreamTales",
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
  image: "https://placehold.co/400x180/22c55e/ffffff?text=AuraChat",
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
  image: "https://placehold.co/400x180/8b5cf6/ffffff?text=Snake+AI",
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
  emoji: "🎓",
  image: "https://placehold.co/400x180/0ea5e9/ffffff?text=WATHEEQ",
  title: "WATHEEQ",
  desc: "Graduation project focused on automating cybersecurity compliance auditing using AI and Retrieval-Augmented Generation (RAG). Developed an intelligent platform that evaluates enterprise policies against regulatory frameworks such as NCA, SAMA, and ECC through hybrid retrieval, advanced reasoning, and automated compliance analysis. Designed a scalable Map–Reduce architecture capable of processing large documents, generating traceable audit reports, compliance scores, violation detection, and actionable recommendations.",
  tech: [
    "Python",
    "LangChain",
    "OpenAI GPT-4o",
    "FAISS",
    "BM25",
    "RAG",
    "FastAPI"
  ],
  tag: "AI",
  github: "https://github.com/Yousef10p/WATHEEQ",
  demo: "https://watheeq.fuzte.com/",
  color: "#0ea5e9",
},


{
  id: 8,
  emoji: "🕌",
  image: "https://placehold.co/400x180/14b8a6/ffffff?text=Naqa",
  title: "Naqa - Prayer Times App",
  desc: "Developed a React-based prayer times application that provides accurate daily prayer schedules, sunrise, midnight, and the last third of the night based on the user's location. Implemented real-time countdowns for upcoming prayer events, elapsed-time tracking for recent prayers, and a collection of Islamic supplications and adhkar. Integrated external APIs to ensure precise prayer calculations according to regional settings and calculation methods.",
  tech: [
    "React",
    "JavaScript",
    "REST API",
    "Bootstrap",
    "CSS",
    "Boxicons"
  ],
  tag: "Software Development",
  github: "https://github.com/Yousef10p/Naqa",
  demo: "https://yousef10p.github.io/Naqa/",
  color: "#14b8a6",
},

{
  id: 9,
  emoji: "🩺",
  image: "https://placehold.co/400x180/ef4444/ffffff?text=PneumoScan",
  title: "PneumoScan",
  desc: "Developed a deep learning model for pneumonia detection from chest X-ray images using EfficientNetB3. Leveraged transfer learning with ImageNet-pretrained weights and fine-tuned the network on a pneumonia dataset to perform binary classification between Normal and Pneumonia cases. Built an interactive Streamlit application that allows users to upload X-ray images and receive predictions with confidence scores, demonstrating the practical application of AI in medical image analysis.",
  tech: [
    "Python",
    "TensorFlow",
    "Keras",
    "EfficientNetB3",
    "Streamlit",
    "Deep Learning"
  ],
  tag: "AI",
  github: "https://github.com/Yousef10p/PneumoNet/tree/main",
  demo: "https://pneumonet-yousefalogiely.streamlit.app/",
  color: "#ef4444",
}

];

// Filter tab labels — add new ones here if you add new tags above
export const projectTags = ["All", "AI", "Software Development" ,"Soon"];

export default projects;
