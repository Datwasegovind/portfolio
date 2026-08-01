# Govind Datwase — Portfolio Website

A modern, dark glassmorphism personal portfolio built with React (Vite),
Framer Motion and plain CSS. Includes a loading screen, scroll progress
bar, cursor glow, particle background, dark/light mode, scroll-reveal
animations, and eight fully responsive sections.

## 1. Setup

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## 2. Project structure

```
src/
├── assets/            profile photo etc.
├── components/        one file per section + shared/ for reusable UI
├── context/            ThemeContext (dark/light mode)
├── data/               config arrays: skills, projects, experience, certificates, socials, navLinks
├── hooks/               useTypingEffect (Hero role animation)
├── styles/             one .css file per component + variables.css (design tokens)
├── App.jsx
└── main.jsx
public/
├── resume.pdf           served at /resume.pdf
├── og-image.jpg          social share preview image
├── favicon.svg
├── projects/             placeholder project screenshots (SVG)
└── certificates/         placeholder certificate images (SVG)
```

## 3. Replacing placeholder content

All editable content lives in `src/data/*.js` — you rarely need to touch
JSX to update text.

| What | Where |
|---|---|
| Profile photo | Replace `src/assets/profile.jpg` with your own image (same filename, or update the import in `src/components/Hero.jsx`) |
| Resume PDF | Replace `public/resume.pdf` with your latest resume (keep the filename, or update the `href` in `Hero.jsx` / `Resume.jsx`) |
| Skills & percentages | `src/data/skills.js` |
| Projects, links, tech tags | `src/data/projects.js` — update `liveUrl` / `githubUrl` (currently `#` placeholders) and swap `image` paths for real screenshots in `public/projects/` |
| Experience timeline | `src/data/experience.js` |
| Certificates | `src/data/certificates.js` — swap `image` paths for real certificate scans in `public/certificates/` |
| Social links | `src/data/socials.js` — GitHub and Instagram URLs are placeholders, update them |
| Nav labels/links | `src/data/navLinks.js` |
| Contact info (email/phone/location) | `src/components/Contact.jsx` (`contactInfo` array) — also update the map `iframe` src to your exact location |
| Meta tags / SEO / OG image | `index.html` |

## 4. Contact form — connecting a real backend

The Contact section validates input client-side (required fields, email
format, phone format) and currently **simulates** a submission with a
1.2s delay so you can see the success/error states — no data is actually
sent anywhere yet.

To wire it up for real, open `src/components/shared/ContactForm.jsx` and
replace the `TODO(backend)` block inside `handleSubmit` with one of:

- **[Formspree](https://formspree.io/)** — create a form, then `POST`
  `values` as JSON to your form endpoint.
- **[EmailJS](https://www.emailjs.com/)** — install `@emailjs/browser`
  and call `emailjs.send(...)` with your service/template IDs.
- **`mailto:`** — simplest option, no backend required, just redirects
  to the visitor's mail client:
  ```js
  window.location.href = `mailto:govindadat0308@gmail.com?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.message)}`
  ```

## 5. Deployment

### Vercel
1. Push this project to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

### Netlify
1. Push this project to a GitHub repo (or drag-and-drop the `dist/` folder after running `npm run build`).
2. In Netlify: **New site from Git** → select the repo.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy.

## 6. Notes

- Animations respect `prefers-reduced-motion` throughout.
- Dark mode is the default brand experience; the toggle stores the
  visitor's choice in `localStorage` so it persists across visits.
- All images are placeholders marked with `TODO` comments — replace them
  with real screenshots/scans before publishing.
