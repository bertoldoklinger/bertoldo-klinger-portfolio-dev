# bertoldoklinger.vercel.app

Personal portfolio for Bertoldo Klinger — Software Engineer.

Built with Next.js 16, Tailwind v4, shadcn/ui, next-intl (EN/PT), Framer Motion,
and cmdk for the command palette. Deployed on Vercel.

## Develop

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

## Build

```bash
pnpm build
pnpm start
```

## Publicar um post

Create `content/posts/my-post.mdx` in English. The file name is the address
(`/blog/my-post`).

```mdx
---
title: "My post"
description: "One sentence shown in lists and link previews."
publishedAt: "2027-01-15"
draft: false
---

Post body in Markdown or MDX.
```

A translation is optional: add `content/posts/my-post.pt.mdx` with the same
header fields. The date always comes from the English file. Without a
translation, `/pt/blog/my-post` shows the English text with a notice.

`draft: true` keeps a file unpublished. A missing title, description or date
fails the build and names the file. Push the file to publish it.

## Conventions

See [.cursorrules](.cursorrules) for the full set of rules. In short:

- Server Components by default; `"use client"` only when needed.
- All copy lives in `messages/{en,pt}.json` via `next-intl`.
- All career/projects/stack data lives in `src/lib/data/*.ts`.
- Design tokens are in `src/app/globals.css` under `@theme` + `:root` / `.dark`.

## Project structure

```
src/
  app/
    [locale]/
      layout.tsx        # root layout (fonts, providers, nav, footer, OG metadata)
      page.tsx          # landing
      blog/             # MDX blog
      not-found.tsx
      opengraph-image.tsx
    globals.css
    sitemap.ts
    robots.ts
  components/
    sections/           # hero, timeline, writing, books, projects, stack, contact
    providers/          # theme + command palette
    ui/                 # shadcn primitives
  i18n/                 # routing, navigation, request config
  lib/
    data/               # site, experience, projects, stack, books
    blog.ts
    utils.ts
  middleware.ts         # next-intl routing
content/posts/          # MDX blog posts
messages/               # en.json, pt.json
```
