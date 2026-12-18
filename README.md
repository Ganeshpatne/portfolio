# Ganesh Patne – portfolio

Personal site: experience, two main projects (AI fraud detection and AgriIQ), research, skills and contact.

Built with React, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons on Vite. Font: Kanit.

## Run it locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build for production

```bash
npm run build     # type-checks, then builds into dist/
npm run preview   # serves the built site on http://localhost:4173
```

`dist/` can go straight to Vercel, Netlify or Cloudflare Pages.

## Where things are

```
src/
  data.ts                    all the text: profile, jobs, projects, research, skills, certificates
  App.tsx                    section order
  index.css                  colours for dark and light mode, .hero-heading gradient, marquee, focus style
  components/
    HeroSection.tsx          nav, intro line, "Hello, I'm GANESH" heading
    MarqueeSection.tsx       scrolling list of what I work on
    AboutSection.tsx         portrait, bio, numbers, education
    ExperienceSection.tsx    one card per role, with expandable details
    ProjectsSection.tsx      fraud detection and AgriIQ
    ResearchSection.tsx      papers, recommendation and the two research figures
    SkillsSection.tsx        skill groups and certifications
    ContactSection.tsx       email, phone, links, footer
    SectionTitle.tsx         the large gradient heading used by each section
    ThemeToggle.tsx          the round light/dark button in the bottom-right corner
public/images/               portrait, research figures and project renders
```

To change any wording, edit `src/data.ts`. To add a project, add an object to the `projects` list there and put its image in `public/images/`.

## Light and dark mode

The site opens in dark mode. The round button in the bottom-right corner switches to light mode, and the
browser remembers the choice. To change a colour, edit the values at the top of `src/index.css`: the
`@theme` block is dark mode and the `.light` block is light mode.

## Motion and accessibility

- Visitors who turn on "reduce motion" in their OS get no floating, parallax or marquee movement.
- Hovering over the marquee pauses it.
- Every link shows a visible focus ring when you move through the page with the keyboard.
