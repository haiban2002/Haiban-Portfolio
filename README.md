# Haiban Ibrahim S — Portfolio (React + Vite)

A single-page developer portfolio built from the resume content, styled in a
blue / black / white "terminal" theme.

## Structure

```
portfolio-react/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── profile.jpg        ← your photo, used by the hero section
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css           ← all styling (design tokens at the top)
    ├── data.js              ← all resume content — edit this to update copy
    ├── useReveal.js          ← scroll-in-view animation hook
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── Reveal.jsx
        ├── SectionHead.jsx
        ├── Experience.jsx
        ├── Education.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Certifications.jsx
        └── Contact.jsx
```

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Outputs a static site to `dist/` — deploy that folder to Vercel, Netlify,
GitHub Pages, or any static host.

## Editing content

All resume text (experience, education, projects, skills, certifications,
links) lives in `src/data.js` — update it there and every section updates
automatically. Swap `public/profile.jpg` to change the photo.
