<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 💼 HireSmart AI Pro
**Your Personal AI Career Coach – Resume Builder, Interview Simulator & Career Analyzer**

[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js-000000?logo=next.js)](https://nextjs.org/)
[![Uses Google Gemini API](https://img.shields.io/badge/AI-Google%20Gemini-blue)](https://ai.google/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Contributions Welcome](https://img.shields.io/badge/Contributions-Welcome-orange)](#-contributing)
[![Live Demo](https://img.shields.io/badge/Live-Demo-blue)](https://ai.studio/apps/drive/1_vStgHXkU1HvHR1kWtM_FemA5FXclmud)

---

## 🚀 View the Live App
**AI Studio Link:**  
👉 https://ai.studio/apps/drive/1_vStgHXkU1HvHR1kWtM_FemA5FXclmud  

This repository includes everything you need to run, customize, and deploy HireSmart AI Pro locally or online.

---

## ⚙️ Run Locally

**Prerequisites**
- Node.js v18 or higher
- A valid Google Gemini API key

**Steps**
```bash
# 1. Clone this repository
git clone https://github.com/<your-username>/hiresmart-ai-pro.git
cd hiresmart-ai-pro

# 2. Install dependencies
npm install

# 3. Add your Gemini API key
echo "GEMINI_API_KEY=your_google_ai_api_key" > .env.local

# 4. Run the app
npm run dev

🌟 Features

✅ AI Resume Builder – Upload or paste resumes, and Gemini AI rewrites them for your target job.
✅ Cover Letter Creator – Auto-generates professional cover letters tailored to the company and role.
✅ AI Interview Simulator – Real-time role-based AI mock interviews with scoring and feedback.
✅ Career Fit Analyzer – Suggests suitable job roles based on your resume.
✅ LinkedIn Optimizer – Enhances your About and Headline for recruiters.
✅ Interactive UI – Light/Dark theme, smooth transitions, and responsive design.
✅ Firebase Auth + Storage – Secure Google Sign-In and data persistence.
✅ Integrated Payments (Razorpay/Stripe) – Supports freemium and premium plans.

🧱 Tech Stack
Layer	Technology
Frontend	Next.js, React, Tailwind CSS
Backend	Node.js, Firebase Functions
AI Engine	Google Gemini API
Database	Firebase Firestore
Authentication	Firebase Auth
Payments	Razorpay / Stripe
Analytics	Google Analytics 4
📂 Project Structure
/src
  /components → Reusable UI parts (Navbar, Cards, Modals)
  /pages → Pages (Home, Dashboard, Tools, Pricing)
  /api → Serverless endpoints (Gemini, Payments)
  /utils → Helpers (validation, data fetch)
  /styles → Tailwind themes and layout
/assets
  /screenshots → Add app visuals here

🔌 Gemini API Example
const response = await fetch(
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + process.env.GEMINI_API_KEY,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: "Improve this resume for a software engineer role." }] }],
    }),
  }
);
const data = await response.json();
console.log(data);

💰 Monetization Plan

💡 Free Tier:
3 AI sessions monthly (resume or cover letter generation).

💎 Pro Tier (₹299/month):
Unlimited resume rewriting, AI interview practice, and cloud storage.

🏫 Enterprise Tier:
Dashboard for colleges, placement cells, and training institutions with multiple user accounts.

🔗 Affiliate Option:
Earn commissions through job portals and learning partnerships.

🧠 Use Cases

Students preparing for placement interviews

Professionals switching careers

Colleges offering AI-driven career support

HR teams screening resumes

🎨 UI/UX Overview

Modern Professional Interface with smooth transitions

Light & Dark Themes stored in local preferences

Adaptive Layout for mobile, tablet, and desktop

Interactive Buttons and clean color scheme inspired by corporate design

🧩 Future Enhancements

🎙️ Voice-based AI Interview Mode

🧾 Resume Scoring and AI Feedback

🗂️ Drag-and-Drop Resume Templates

🌍 Multi-language Resume Writing

📅 Application Tracking Dashboard

📸 Screenshots

(Add screenshots after deployment)

/assets/screenshots/
  homepage.png
  dashboard.png
  ai-tools.png
  interview-sim.png

🧑‍💻 Contributing

Contributions are welcome.

# 1. Fork the repository
# 2. Create your branch
git checkout -b feature-name

# 3. Commit and push
git commit -m "Added new feature"
git push origin feature-name


Then open a Pull Request on GitHub.

🪪 License

Licensed under the MIT License
© 2025 HireSmart AI Pro
