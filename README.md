# SUSHMITHA P — THE SERIES

A cinematic, streaming-inspired developer portfolio for **Sushmitha P** — Computer Science Engineering Student, Backend Developer, and AI/ML Enthusiast targeting Java Backend and Software Developer roles.

## Run Locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Static output is generated in `dist/` and can be deployed directly to Vercel, Netlify, or GitHub Pages.

## Updating Content & Media

All portfolio content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **Identity & Contact**: `profile`
- **Education**: `education`
- **Internships (5 roles)**: `experience`
- **Projects (8 projects)**: `projects` (add `github` / `liveDemo` URLs once verified public links are available)
- **Skills & Project Evidence**: `skillCategories`, `skillEvidence`
- **Certifications (11) & Hackathons**: `certifications`, `achievements`
- **Viewer Profiles**: `viewerProfiles` (`Sushmitha`, `Recruiter`, `Developer`, `Explorer`)

**Resume PDF**: `public/assets/Sushmitha_P_Resume.pdf` (original uploaded resume PDF).

**Portrait Pipeline**: Replace `portrait-source.png` and run `npm run images` to regenerate responsive WebP portraits (`portrait-420.webp`, `portrait-720.webp`, `portrait-1100.webp`, `portrait-avatar.webp`) and `og-image.jpg` in `public/assets/`.
