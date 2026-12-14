# Prathamesh Mandhane – Personal Portfolio

A minimal, developer-focused personal portfolio built with semantic HTML5, modern CSS3, and vanilla JavaScript, designed for direct deployment on GitHub Pages.

## Structure

- `index.html` — Semantic page layout, SEO/Open Graph metadata, inline SVG icon sprite, hero, timeline background, contact section, and footer.
- `css/styles.css` — Dark (`:root`) and light (`[data-theme="light"]`) design tokens, glassmorphic cards, cursor spotlight glow, timeline markers, responsive breakpoints, and reduced-motion support.
- `js/data.js` — Easy-to-edit data module for projects, achievements, certifications, technical skills, and typewriter phrases.
- `js/main.js` — Constellation canvas background, theme persistence (`localStorage`), project category switcher, scroll reveal, active section navigation indicator, mobile menu, and typewriter animation.

## Updating Content

Edit `js/data.js` to:
- Add GitHub repository (`repoUrl`) or live deployment (`demoUrl`) URLs to any project card.
- Add new completed certifications (with optional `date` and `credentialUrl`).
- Update skills, achievements, or hero typewriter phrases.

## Deploying to GitHub Pages

1. Push this repository to GitHub (e.g., `Prath318.github.io` for a user site, or any project repository).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your main branch (e.g., `main`) and `/ (root)` folder, then click **Save**.
5. Your portfolio will be live at `https://Prath318.github.io/` (or `https://Prath318.github.io/<repo-name>/`).
