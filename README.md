# Indu Parvathi Sujith — Portfolio Website

A premium, modern, responsive personal portfolio website for a Computational Biology student. Built with HTML, CSS, and JavaScript featuring glassmorphism design, dark/light mode, and recruiter-focused content.

## Project Overview

This portfolio showcases skills and projects at the intersection of **Computational Biology**, **Bioinformatics**, **Python**, **Data Analytics**, and **Machine Learning**. It is designed to be ATS-friendly, SEO-optimized, and suitable for research, biotech, healthcare, and software engineering opportunities.

## Features

- **Sticky Navigation** with animated active section highlighting
- **Scroll Progress Bar** at the top of the page
- **Back to Top** button
- **Dark / Light Mode** toggle with localStorage persistence
- **Typing Effect** rotating through professional roles
- **Animated Skill Progress Bars** triggered on scroll
- **Glassmorphism Cards** with hover animations
- **Responsive Timeline** for education and experience
- **Particles.js** interactive hero background
- **Lazy Loading** for images
- **Loading Screen** on initial page load
- **Smooth Reveal Animations** via AOS (Animate On Scroll)
- **SEO Meta Tags**, Open Graph, Twitter Cards, and JSON-LD structured data
- **Accessible Design** (WCAG-friendly skip link, ARIA labels, reduced motion support)

## Technologies Used

| Category | Technology |
|----------|------------|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 5 |
| Scripting | Vanilla JavaScript |
| Animations | AOS, Particles.js |
| Fonts | Google Fonts (Poppins, Inter) |
| Icons | Bootstrap Icons |

## Folder Structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg
│   ├── resume/
│   │   └── resume.pdf          ← replace with your resume
│   ├── icons/
│   └── favicon/
│       └── favicon.svg
└── README.md
```

## Installation

1. **Clone or download** this repository.
2. **Open locally** — double-click `index.html` or use a local server:

   ```bash
   # Using Python
   cd portfolio
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000`

3. **Replace placeholder content** (see Customization Guide below).

No build step or package manager is required.

## Customization Guide

### Personal Information

| File | What to change |
|------|----------------|
| `index.html` | Name, bio, social links, email, timeline entries |
| `index.html` | Meta tags, canonical URL, JSON-LD `sameAs` links |
| `assets/resume/resume.pdf` | Your actual resume PDF |
| `assets/images/profile-placeholder.svg` | Replace with your photo (e.g. `profile.jpg`) |

### Social Links

Search for `your-profile`, `your-username`, and `your.email@example.com` in `index.html` and replace with your real URLs.

### Projects

Update the three project cards in the `#projects` section with your real project titles, descriptions, tags, and GitHub/demo links. Replace placeholder divs with `<img>` tags when you have screenshots:

```html
<img src="assets/images/project-1.jpg" alt="Project description" class="project-img" loading="lazy">
```

### Colors

Edit CSS variables at the top of `css/style.css`:

```css
:root {
  --primary: #4F46E5;
  --secondary: #06B6D4;
  --accent: #8B5CF6;
}
```

### Contact Form

The form currently shows a success alert. To make it functional, integrate one of:

- [Formspree](https://formspree.io) — add `action="https://formspree.io/f/YOUR_ID"` to the form
- [Netlify Forms](https://docs.netlify.com/forms/setup/) — add `netlify` attribute
- [EmailJS](https://www.emailjs.com/) — configure in `js/script.js`

## Deploying to GitHub Pages

1. Push the `portfolio/` folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select your branch (e.g. `main`) and folder (`/` or `/docs`).
4. Your site will be live at `https://yourusername.github.io/repo-name/`.
5. Update the `canonical` URL and JSON-LD `url` in `index.html`.

## Deploying to Netlify

1. Sign in at [netlify.com](https://www.netlify.com).
2. Drag and drop the `portfolio/` folder onto the deploy area, **or** connect your GitHub repo.
3. Build command: *(leave empty)*  
   Publish directory: `/` (or `portfolio/` if repo root is parent)
4. Your site gets a `.netlify.app` URL instantly.

## Deploying to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. From the `portfolio/` directory run: `vercel`
3. Follow prompts — no build command needed for static HTML.
4. For production: `vercel --prod`

Alternatively, import the repo at [vercel.com/new](https://vercel.com/new).

## Performance Optimization

- CDN-hosted libraries (Bootstrap, AOS, Particles.js) with integrity hashes
- `preconnect` for Google Fonts
- Native `loading="lazy"` on below-fold images
- Minimal custom JavaScript — no heavy frameworks
- CSS custom properties for efficient theme switching
- `prefers-reduced-motion` media query support

## SEO Features

- Semantic HTML5 structure with proper heading hierarchy
- Meta description, keywords, and author tags
- Open Graph tags for social sharing
- Twitter Card meta tags
- JSON-LD `Person` structured data for search engines
- Canonical URL
- Descriptive `alt` text on images

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

---

Built with care for **Indu Parvathi Sujith** — Computational Biology & Bioinformatics.
