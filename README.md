# victoriapaintsil.com

Personal website of Victoria Paintsil: artificial intelligence and international dispute resolution.

Built with Next.js (App Router). Fonts (Literata and Public Sans) load through `next/font/google`. All styling lives in `src/app/globals.css`; there is no CSS framework.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

| Page | File |
| --- | --- |
| Home | `src/app/page.tsx` |
| About | `src/app/about/page.tsx` |
| Areas of Focus | `src/app/focus/page.tsx` |
| Writing & Insights | `src/app/writing/page.tsx`, `src/app/writing/[slug]/page.tsx` |
| Contact | `src/app/contact/page.tsx` |

Site name, email, LinkedIn and the navigation are set once in `src/lib/site.ts`.

Old URLs (`/blog/...`, `/projects/...`, `/services`) redirect to the new pages; see `next.config.ts`.

## Adding an article

Add a Markdown file to `posts/`. The file name becomes the URL (`posts/my-article.md` is served at `/writing/my-article`).

```markdown
---
title: "Article title"
date: "2026-11-02"
excerpt: "One or two sentences shown on the Writing page and in search results."
---

Article text in Markdown.
```

Add `listed: false` to the front matter to keep an article reachable by its URL but leave it off the Writing page, the home page and the sitemap.

## Analytics

Vercel Analytics is always on and sets no cookies. Google Analytics loads only when `NEXT_PUBLIC_GA_ID` is set, and the cookie notice appears only in that case. See `ANALYTICS_SETUP.md`.
