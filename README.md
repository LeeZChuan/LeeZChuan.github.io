# my-blog

A personal blog built with Next.js 14, Tailwind CSS, and Markdown.

## Features

- Markdown-based blog posts with frontmatter support
- Dark / light mode toggle
- Per-post table of contents with smooth scroll and active highlight
- Syntax-highlighted code blocks
- Responsive layout
- Category and tag filtering
- Public Umami statistics page with visit trends, referrers, and visitor countries

## Project Structure

```
src/
├── app/
│   ├── about/         # About page
│   ├── blog/          # Blog list and post pages
│   ├── projects/      # Projects page
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── TableOfContents.tsx
│   ├── ThemeProvider.tsx
│   ├── ThemeToggle.tsx
│   └── TopNav.tsx
├── content/
│   └── blog/          # Markdown posts organized by category
│       ├── journal/
│       ├── tech/
│       └── tools/
└── lib/
    └── posts.ts       # Markdown parsing and post utilities
```

## Commands

| Command         | Action                        |
| :-------------- | :---------------------------- |
| `npm install`   | Install dependencies          |
| `npm run dev`   | Start dev server at port 3000 |
| `npm run build` | Build for production          |
| `npm start`     | Start production server       |

## Writing Posts

Add a `.md` file to `src/content/blog/<category>/`. Each file requires frontmatter:

```md
---
title: "Post Title"
description: "Short description"
date: "2024-01-01"
category: "tech"
tags: ["tag1", "tag2"]
---

Post content here...
```

Supported categories: `tech`, `tools`, `journal`.

## Visitor Analytics

The **Statistics** navigation tab opens `/stats`, a public Umami dashboard embedded
in a page that uses the blog's typography, navigation, colors, and light/dark theme.
The blog stays on GitHub Pages. No analytics API key or additional blog backend is
needed; the tracking script and public dashboard are hosted by Umami.

### Create the Umami website and shares

1. Create a free account on [Umami Cloud](https://cloud.umami.is/), add a website
   named `LeeZChuan`, and set its domain to `leezchuan.github.io`.
2. In the website's settings, open **Tracking code**. Copy its `data-website-id`
   value. The cloud script URL defaults to `https://cloud.umami.is/script.js`; use
   the `src` from your tracking code if it differs or you self-host Umami.
3. Open **Share URL**, add a public share, and enable **Overview** and whichever
   other traffic views you want readers to see. Keep filters enabled so readers
   can select a date range. Select the **Light** theme and copy the Share URL.
4. For a panel that follows the blog's theme toggle, create another share of the
   **same website** with the same views and the **Dark** theme. Both shares use
   the same analytics data; this does not create a second tracked website.

Umami v3 stores the theme in each share's settings. The blog selects the matching
share when its theme changes, rather than relying on unsupported URL parameters
or trying to modify a cross-origin iframe. The second share is optional: with only
one configured URL, both blog themes use that share's own appearance. Fonts,
charts, internal layout, and language inside the iframe remain controlled by
Umami. A public **Board** share URL can also be used for a more focused dashboard.

### Configure and deploy

This blog's Website ID is already configured as
`51be6948-5ab8-4e27-9370-c09c0715a12c` in the deployment workflow and `.env.example`.
The public dashboard is configured as
`https://cloud.umami.is/share/RmVTcFHutqqPMeOz`. These values are included in the
deployment workflow and `.env.example`; repository variables can override them.
Until a separate dark share is configured, both blog themes use this dashboard.

In this GitHub repository, open **Settings → Secrets and variables → Actions →
Variables** to configure the public shares or override tracking settings:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Optional override for this blog's configured Website ID |
| `NEXT_PUBLIC_UMAMI_SCRIPT_URL` | Optional; defaults to Umami Cloud's `script.js` |
| `NEXT_PUBLIC_UMAMI_SHARE_URL` | Optional override for this blog's configured public Share URL |
| `NEXT_PUBLIC_UMAMI_SHARE_URL_DARK` | Optional public Share URL with the Dark theme |

All four values are public configuration, not account credentials. Never put an
Umami API key or account password in these variables.

Push the updated code to the `next` branch to deploy. If it is already deployed,
rerun **Deploy to GitHub Pages** after adding or changing variables: configuration
is embedded at build time. Visit the published blog, navigate between pages, then
open **Statistics** to verify that real visits and referrers appear.

For local preview, copy `.env.example` to `.env` (ignored by Git), set the values,
and run `npm run dev`. The public panel works in development, but tracking is
disabled. For a production preview, run `npm run build` and serve the exported
`out/` directory with a static web server rather than `next start`.

Tracking only loads in production when the website ID and script URL are present,
and is restricted to the hostname in `siteConfig.url`. For a custom domain, also
set `NEXT_PUBLIC_SITE_URL` in the build environment and update the domain in Umami.
Umami automatically tracks Next.js navigation; no manual pageview events are sent.
If no valid public share is configured, `/stats` shows a styled empty state rather
than sample numbers. Data starts when tracking is connected, so older visits
cannot be recovered. Referrers depend on what visitors' browsers send.

The panel loads immediately when the Statistics page opens. If its document is
still loading after 15 seconds, the page replaces the spinner with a slow-loading
message while leaving the request running. **Reload panel** restarts the embedded
dashboard without reloading the blog. It remains available after loading because
cross-origin iframe events cannot confirm that Umami's dashboard rendered.

If the embedded panel does not display, use its **Open in a new tab** link. For a
self-hosted Umami instance, allow the blog's origin using `ALLOWED_FRAME_URLS` on
the **Umami server** and rebuild that service. Do not add this setting to the blog.

See Umami's [tracking setup](https://docs.umami.is/docs/collect-data),
[public sharing](https://docs.umami.is/docs/enable-share-url), and
[embedding guide](https://docs.umami.is/docs/guides/create-a-public-dashboard).
