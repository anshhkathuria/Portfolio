# Portfolio

This is a my developer portfolio built directly from the Figma design (**Portfolio (Community)**) using **React 19**, **Vite 6**, and **Tailwind CSS 4**.

---

## 📂 Project Structure

```
portfolio/
├── public/
│   └── assets/                  # All downloaded Figma assets (SVGs, PNGs, icons)
├── src/
│   ├── components/
│   │   ├── Header.tsx           # Navigation bar with desktop links, logo & lang switcher
│   │   ├── Footer.tsx           # Footer with media links, role & copyright
│   │   ├── SocialBar.tsx        # Sticky left-side social links bar (GitHub, Dribbble, Figma)
│   │   ├── MobileMenu.tsx       # Responsive mobile slide-in menu drawer
│   │   ├── SectionHeading.tsx   # Styled '#' section titles with horizontal divider line
│   │   ├── ProjectCard.tsx      # Project card component with live & cached action buttons
│   │   ├── SkillBox.tsx         # Outlined skills category card
│   │   └── DecorativeDots.tsx   # Reusable matrix dot grid
│   ├── data/
│   │   └── portfolioData.ts     # ⭐ ALL CONTENT IS HERE: Edit name, bio, projects, skills & contacts
│   ├── views/
│   │   ├── HomeView.tsx         # Main landing view (Hero, Quote, Projects, Skills, About, Contacts)
│   │   ├── ProjectsView.tsx     # Full /projects view (Complete apps + Small projects)
│   │   ├── AboutView.tsx        # Full /about-me view (Bio, Skills matrix, Fun facts)
│   │   └── ContactsView.tsx     # Full /contacts view (Message me, Support, All-media)
│   ├── App.tsx                  # Root layout & tab router
│   ├── index.css                # Tailwind CSS v4 configuration & custom styling
│   └── main.tsx                 # React entrypoint
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## ⚡ Quick Start

### 1. Clone & Open in VS Code
```bash
git clone https://github.com/anshhkathuria/Portfolio.git
cd Portfolio
npm install
code .
```

### 2. Run the Live Website (Hot-Reload)
In your VS Code terminal (or terminal app), run:
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser. Any change you save in VS Code will instantly update live in your browser!

### 3. How to Customize
Everything is centralized in **`src/data/portfolioData.ts`**:
* **Name & Role:** Edit `personal.name`, `role`, `tagline`, and `bio`.
* **Projects & Research:** Update `projects`, `smallProjects`, and `research`.
* **Skills & Contacts:** Update `skills`, `topSkillsProgress`, and `socials`.

---

## 🛠️ Build for Production

When you are ready to deploy to Vercel, Netlify, or GitHub Pages:
```bash
npm run build
```
This generates an optimized static bundle in the `dist/` directory ready for any web host.
