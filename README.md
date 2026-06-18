# Yousef's Portfolio — React + Vite

A modern, professional personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## ✨ Features

- **Dark premium theme** with sky-blue / indigo accent system
- **Animated typing effect** in Hero section
- **Project filter system** by tag / technology
- **Smooth scroll** navigation with **active section highlighting**
- **Framer Motion** scroll-reveal animations throughout
- **Back-to-top** button with smooth scroll
- **Contact form** (front-end; ready for EmailJS/Formspree)
- **Fully responsive** — mobile, tablet, desktop
- **SEO meta tags** in index.html
- **Accessible** keyboard navigation + focus states

## 📁 Folder Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   └── Contact.jsx
│   └── ui/
│       └── index.jsx       ← Shared UI components
├── data/
│   └── portfolio.js        ← All your content lives here
├── hooks/
│   └── index.js            ← Custom React hooks
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone or download the project
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📝 Customisation

### 1. Update your personal info
Edit **`src/data/portfolio.js`** — this is the single source of truth for all content:
- Name, title, summary
- Contact links (email, phone, LinkedIn, GitHub)
- Skills and proficiency levels
- Project cards (title, description, tech, GitHub, demo)
- Experience and education entries

### 2. Add your photo
Replace the photo placeholder in `src/components/sections/Hero.jsx`:
```jsx
// Find this block and replace the placeholder div:
<img
  src="/your-photo.jpg"
  alt="Yousef"
  className="w-full h-full object-cover"
/>
```
Place your image in the `public/` folder.

### 3. Add your CV
Place your CV file at `public/cv.pdf`. The download button in the Hero already links to `/cv.pdf`.

### 4. Enable contact form emails
The form is front-end only. To send real emails, use [EmailJS](https://www.emailjs.com/) or [Formspree](https://formspree.io/):

**EmailJS example** (in `Contact.jsx`):
```bash
npm install @emailjs/browser
```
```jsx
import emailjs from '@emailjs/browser';
// Replace the setTimeout in handleSubmit with:
emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY')
  .then(() => setStatus('sent'))
  .catch(() => setStatus('idle'));
```

## 🌐 Deploy to GitHub Pages

### Step 1 — Create a GitHub repository
```bash
git init
git add .
git commit -m "Initial portfolio"
gh repo create portfolio --public --push
```

### Step 2 — Install gh-pages
```bash
npm install -D gh-pages
```

### Step 3 — Update `package.json`
Add these scripts:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 4 — Deploy
```bash
npm run deploy
```

Your site will be live at `https://yourusername.github.io/portfolio/`

> **Note:** Update `vite.config.js` `base` to match your repo name:
> ```js
> base: '/portfolio/',
> ```

## 🛠 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19 | UI framework |
| Vite | 8 | Build tool |
| Tailwind CSS | 4 | Utility-first styling |
| Framer Motion | 11 | Animations |
| React Icons | 5 | Icon library |

## 📄 License

MIT — free to use and modify for your personal portfolio.
