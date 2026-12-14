# Nanditha M — Developer Portfolio

[![Deploy React Portfolio to GitHub Pages](https://github.com/Nanditha4955/MyPortfolio/actions/workflows/static.yml/badge.svg)](https://github.com/Nanditha4955/MyPortfolio/actions/workflows/static.yml)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat&logo=framer&logoColor=white)](https://www.framer.com/motion/)

A modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Live Demo

- **Live Site (GitHub Pages):** [https://nanditha4955.github.io/MyPortfolio/](https://nanditha4955.github.io/MyPortfolio/)
- **Featured Project (Expense Tracker):** [GitHub Repository](https://github.com/Nanditha4955/expense-tracker)

---

## ✨ Features

- **Deep Navy, Violet & Blue Design:** Glassmorphic cards, ambient cosmic gradients, custom motion primitives, and 3D tilt interactions with `prefers-reduced-motion` support.
- **Responsive Navigation:** Sticky navbar with mobile drawer and smooth section scrolling.
- **Portfolio Sections:**
  - **Hero:** Dynamic typewriter roles (`Full-Stack Developer`, `MERN Stack Developer`, `React Developer`, `Software Developer`), interactive multi-tab code preview (`Developer.jsx`, `CRMService.js`, `AIAgent.py`), and quick navigation.
  - **About:** Engineering background covering full-stack development (React, Node.js, Express.js, Python, SQL/NoSQL) and multi-tiered CRM engineering.
  - **Skills:** Categorized into **Frontend** (`React JS`, `JavaScript (ES6+)`, `HTML5`, `CSS3`, `Tailwind CSS`, `Figma (UI/UX)`), **Backend & Languages** (`Node JS`, `Express JS`, `RESTful APIs`, `Java`, `Python`, `C`), **Database & Cloud** (`MySQL`, `PostgreSQL`, `MongoDB`, `Firebase`, `AWS`), and **Tools & Practices** (`Git`, `GitHub`, `VS Code`, `XAMPP`, `MySQL Workbench`, `Agile/SDLC`).
  - **Experience:** Internships at **INDBIN CRM Fintech Services LLP**, **Teklearn**, and **NEST Cyber Campus**.
  - **Projects:** Interactive showcase with live UI mock previews for **Expense Tracker**, **Mock Interview Training Platform Using AI Agents**, and **School Bus Tracking System**.
  - **Education:** B.Tech in Computer Science and Engineering (2022–2026, CGPA 7.53/10, Minor Degree in Robotics and Automation) at Mangalam College of Engineering.
  - **Certifications:** Credentials from Infosys Springboard (MERN Stack & FSD), AWS (Cloud Practitioner Essentials & Foundations of Prompt Engineering), and NPTEL • IIT Madras (Python for Data Science), with a **Show Credential** modal viewer.
  - **Resume:** Direct PDF download (`Nanditha_M_Resume.pdf`), fullscreen preview modal, and open-in-new-tab option.
  - **Contact:** Direct contact links and client-side `mailto:` inquiry form.

---

## 🛠️ Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Bundler & Build Tool:** [Vite 5.4](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/), PostCSS, Autoprefixer
- **Animations:** [Framer Motion 11](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Deployment & CI/CD:** GitHub Actions & GitHub Pages (with Vercel-compatible base path config)

---

## 📁 Project Structure

```text
MyPortfolio/
├── .github/
│   └── workflows/
│       └── static.yml              # GitHub Actions automated Pages deployment
├── public/
│   ├── certificates/               # Certificate images for the credential modal
│   ├── Nanditha_M_Resume.pdf       # Downloadable PDF resume
│   └── profile.jpg                 # Profile image
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BackgroundEffects.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── MotionPrimitives.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectPreview.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js        # Centralized portfolio content & links
│   ├── App.jsx                     # Root layout and section composition
│   ├── index.css                   # Global styles & Tailwind directives
│   └── main.jsx                    # React DOM entry point
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
├── postcss.config.js               # PostCSS configuration
├── tailwind.config.js              # Tailwind theme & color setup
├── vite.config.js                  # Vite configuration (GitHub Pages & Vercel)
├── CHANGELOG.md                    # Project change history
└── README.md                       # Project documentation
```

---

## 💻 Getting Started Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (version 18 or higher) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Nanditha4955/MyPortfolio.git
   cd MyPortfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview the production build:**
   ```bash
   npm run preview
   ```

---

## 🌐 Deployment (GitHub Pages)

The project deploys automatically to **GitHub Pages** using GitHub Actions:

1. In your GitHub repository, navigate to **Settings** > **Pages**.
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.
3. Every push to the `main` branch automatically triggers `.github/workflows/static.yml` to build and deploy the live site at:  
   👉 **[https://nanditha4955.github.io/MyPortfolio/](https://nanditha4955.github.io/MyPortfolio/)**

---

## 📬 Contact & Connect

- **Email:** [mnanditha186@gmail.com](mailto:mnanditha186@gmail.com)
- **LinkedIn:** [linkedin.com/in/Nanditha2004](https://linkedin.com/in/Nanditha2004)
- **GitHub:** [github.com/Nanditha4955](https://github.com/Nanditha4955)
