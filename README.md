# Developer Portfolio

A fast, mostly static portfolio for game-development and data-science work, built with Astro, Tailwind CSS, TypeScript, Astro Content Collections, and Lucide icons. It uses no React, API keys, or external image services.

The four included projects are clearly marked placeholders. Replace or delete them when you are ready.

## Open, install, and run

Open the `portfolio-site` folder itself in Visual Studio Code. Node.js 22.13 or newer is required.

```bash
npm install
npm run dev
```

Astro prints a local address, normally `http://localhost:4321`. Open it in your browser; saved changes appear while the server runs.

Build and preview the production version:

```bash
npm run build
npm run preview
```

The static production files are generated in `dist/`.

The final build step also adds a tiny deployment-only worker entry for OpenAI Sites. It adds no browser JavaScript and does not change the static Vercel workflow.

## Folder structure

```text
portfolio-site/
├── public/
│   ├── images/
│   │   ├── profile/
│   │   └── projects/
│   ├── resume/
│   ├── favicon.svg
│   └── og.png
├── src/
│   ├── components/          Reusable interface and media pieces
│   ├── config/site.ts       Personal details, links, biography, skills
│   ├── content/projects/    One Markdown file per project
│   ├── content.config.ts    Project-field validation
│   ├── layouts/             Shared page and detail-page shells
│   ├── pages/               Astro routes
│   └── styles/global.css    Theme variables and site-wide styles
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Change personal information

Edit `src/config/site.ts`. It is the single source of truth for your production site URL, name, title, introduction, biography, email, social links, resume path, profile image, education, interests, skills, technologies, and tools. You do not need to update the header, hero, About page, or footer separately.

To add a profile image:

1. Put it in `public/images/profile/`, such as `portrait.jpg`.
2. Change these values in `src/config/site.ts`:

```ts
profileImage: '/images/profile/portrait.jpg',
profileImageAlt: 'Portrait of Your Name',
```

An empty `profileImage` automatically uses the monogram fallback.

## Change colors

Edit only the variables at the top of `src/styles/global.css`:

```css
:root {
  --color-background: #0b0e12;
  --color-surface: #121820;
  --color-surface-elevated: #18212b;
  --color-surface-hover: #1d2935;
  --color-primary: #91c8ff;
  --color-secondary: #ffbf75;
  --color-text: #f4f7fb;
  --color-text-muted: #9ba9b8;
  --color-border: #263545;
  --color-focus: #ffd29a;
}
```

All components use these shared tokens.

## Add a project

A project Markdown file supplies its card, category placement, detail route, and SEO. There is no route or card list to update.

1. Copy a similar file from `src/content/projects/`.
2. Rename it, for example `my-new-game.md`.
3. Edit its frontmatter.
4. Write the case study below the closing `---`.
5. Add media under `public/images/projects/my-new-game/`.

The filename becomes the URL:

```text
src/content/projects/my-new-game.md → /projects/my-new-game
```

### Game-development example

```yaml
---
title: 'My New Game'
category: 'game-development'
featured: true
year: 2026
summary: 'A concise explanation of the project and your contribution.'
coverImage: '/images/projects/my-new-game/cover.jpg'
coverAlt: 'Gameplay from My New Game'
technologies:
  - Unity
  - C#
  - Shader Graph
role: 'Game Programmer'
engine: 'Unity'
teamSize: 1
duration: '3 Months'
github: 'https://github.com/your-account/your-repository'
demo: 'https://example.com'
---
```

### Data-science example

```yaml
---
title: 'Customer Churn Analysis'
category: 'data-science'
featured: false
year: 2026
summary: 'Exploratory analysis and a validated churn model.'
coverImage: '/images/projects/customer-churn/cover.jpg'
coverAlt: 'Customer churn model results dashboard'
technologies:
  - Python
  - Pandas
  - Scikit-learn
projectType: 'Machine Learning Case Study'
github: 'https://github.com/your-account/your-repository'
---
```

Required fields are `title`, `category`, `featured`, `year`, `summary`, and `technologies`. Optional fields are `coverImage`, `coverAlt`, `role`, `engine`, `teamSize`, `duration`, `projectType`, `github`, `demo`, `video`, and `gallery`. Omit fields that do not apply; empty labels are never rendered.

## Write a case study

Markdown headings control the sections that appear. Use only those relevant to the project:

```markdown
## Introduction
## The Problem
## My Role
## Gameplay Systems
## Technical Implementation
## Challenges
## Solutions
## Results
## What I Learned
```

Astro validates frontmatter during development and builds, and points to the content file if a value is invalid.

## Feature, delete, or link a project

Set `featured: true` to show a project on the homepage. It still appears on its category page when `featured` is false.

To delete a project, remove its Markdown file. Its card and detail route disappear automatically; no routing edits are required. You may also delete its matching public media folder.

Add repository and live-demo buttons with:

```yaml
github: 'https://github.com/your-account/your-repository'
demo: 'https://your-demo.example'
```

## Add screenshots

Use a project-specific folder:

```text
public/images/projects/my-new-game/
├── cover.jpg
├── gameplay-01.jpg
└── gameplay-02.jpg
```

Reference the cover with `coverImage`. Add a gallery in frontmatter:

```yaml
gallery:
  - src: '/images/projects/my-new-game/gameplay-01.jpg'
    alt: 'Player navigating the forest area'
    caption: 'The final traversal and lighting pass.'
  - src: '/images/projects/my-new-game/gameplay-02.jpg'
    alt: 'Enemy behavior-debugging view'
```

Use meaningful alt text. Gallery images load lazily. If `coverImage` is omitted, a CSS fallback appears instead of a broken image.

## Add video

For YouTube:

```yaml
video: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID'
```

For local video, place the file under `public/videos/`:

```yaml
video: '/videos/my-new-game/gameplay.mp4'
```

Local video uses native controls and never autoplays.

## Replace the resume

Put your PDF at `public/resume/resume.pdf`. The default path is already configured in `src/config/site.ts`. If the filename changes, update `resumeUrl` there. This placeholder project intentionally contains no real resume PDF.

## Deploy to Vercel

This is a static Astro site, so Vercel can deploy it without an adapter or environment variables.

1. Push the folder to a GitHub, GitLab, or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import it.
3. If the portfolio is inside a larger repository, set its Root Directory to `portfolio-site`.
4. Confirm the **Astro** framework preset, then choose **Deploy**.

Vercel runs `npm run build` and publishes `dist/`. Later pushes to the production branch deploy automatically.

After Vercel gives you the final domain, set `siteUrl` in `src/config/site.ts` to that HTTPS address and deploy once more. This keeps canonical and social-preview URLs correct.

For the CLI route:

```bash
npm install --global vercel
vercel
```

When asked whether to override detected settings, choose **No**. Use `vercel --prod` only when you intend a production release.

Official references: [Astro's Vercel guide](https://docs.astro.build/en/guides/deploy/vercel/) and [Vercel's Astro guide](https://vercel.com/docs/frameworks/frontend/astro).

## Before publishing

- Replace the placeholder values in `src/config/site.ts`.
- Replace or remove every project whose title includes “Placeholder”.
- Add your profile and project images.
- Put your resume at `public/resume/resume.pdf`.
- Regenerate `public/og.png` if the brand or name changes.
- Run `npm run build` and fix any reported content errors.
