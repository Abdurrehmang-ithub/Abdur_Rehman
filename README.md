# ABDURREHMAN — Premium Developer & Cybersecurity Portfolio

> **"Curious Mind. Creative Developer. Future Cybersecurity Professional."**

A world-class, responsive, dark-themed personal portfolio website built with **React**, **Vite**, and **Tailwind CSS**. Custom-designed for **Abdurrehman**—a Computer Science and Cybersecurity student from Pakistan developing into an international web developer.

---

## ⚡ Key Highlights & Design System

* **Aesthetic**: Deep charcoal/black (`#07090e`), electric cyan/blue accents (`#00d2ff`), crisp typography, subtle ambient glows, and clean glassmorphism.
* **Architecture**: Fully modular and data-driven. **All portfolio information, projects, skills, education, and social links are centrally configured in [`src/data/portfolioData.js`](./src/data/portfolioData.js).**
* **Mobile-First & Responsive**: Designed to scale flawlessly across smartphones, tablets, laptops, and ultra-wide screens.
* **Authenticity & Integrity**: Transparent skill badges (`Practicing`, `Familiar`, `Learning`) without fabricated percentage bars or unearned certificates.

---

## 🚀 Getting Started

### 1. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 2. Build for Production
```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

### 3. Preview Production Build
```bash
npm run preview
```

---

## 🛠️ How to Customize Your Portfolio

You do **not** need to touch complex React code to update your info! Simply edit:

👉 [`src/data/portfolioData.js`](./src/data/portfolioData.js)

### Common Updates:
1. **Update Social & Contact Links**:
   ```javascript
   socialLinks: {
     linkedin: { url: "https://linkedin.com/in/your-actual-handle", ... },
     github: { url: "https://github.com/your-actual-username", ... },
     email: { address: "your-real-email@gmail.com", ... },
     whatsapp: { number: "+92 300 1234567", url: "https://wa.me/923001234567", ... }
   }
   ```
2. **Add Verified Certifications**:
   Uncomment and fill out the `certifications.items` array in `portfolioData.js`.
3. **Link Real GitHub Repositories & Demos**:
   Add your `github` and `demo` URLs into the corresponding project objects in `portfolioData.js`.

---

## 📁 Project Structure

```
Portfolio/
├── public/
│   ├── favicon.svg             # Custom glowing "AR." brand monogram icon
│   └── ...
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky blur header with AR. brand logo & mobile drawer
│   │   ├── Hero.jsx            # Impactful hero with identity tags, CTA buttons & profile card
│   │   ├── About.jsx           # "More Than Just a Student", bio, interests, education timeline
│   │   ├── Skills.jsx          # Categorized skills with honest proficiency labels & filter tabs
│   │   ├── Projects.jsx        # 6 featured project showcases with filter tabs
│   │   ├── ProjectThumbnail.jsx# Bespoke vector UI mockups for all projects
│   │   ├── ProjectModal.jsx    # Interactive project details & architecture modal
│   │   ├── Cybersecurity.jsx   # 6 core domains, learning tools & visual roadmap
│   │   ├── Experience.jsx      # Academic, personal & creative project activities
│   │   ├── Services.jsx        # 4 genuine services offered + transparency disclosure
│   │   ├── Education.jsx       # 4-stage academic progression & certifications section
│   │   ├── Contact.jsx         # Validated message form & direct contact cards
│   │   ├── Footer.jsx          # Brand message, quick links & back-to-top button
│   │   └── SocialIcons.jsx     # High-precision SVG brand icons (GitHub, LinkedIn, WhatsApp)
│   ├── data/
│   │   └── portfolioData.js    # Single source of truth for all data & content
│   ├── App.jsx                 # Main layout
│   ├── index.css               # Tailwind CSS directives, utilities & dark theme setup
│   └── main.jsx
├── tailwind.config.js          # Custom colors, typography & animations
└── package.json
```

---

## 🌐 Deploying to the Web

### Deploy on Vercel:
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com).
3. Import this repository and click **Deploy**. Vercel will automatically detect Vite!

### Deploy on Netlify:
* Build Command: `npm run build`
* Publish Directory: `dist`

---

&copy; Abdurrehman. All rights reserved.
