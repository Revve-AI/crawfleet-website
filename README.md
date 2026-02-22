# Crawfleet Website

Landing site and documentation for [Crawfleet](https://github.com/Revve-AI/crawfleet), the open-source OpenClaw fleet manager.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- `/` — Landing page
- `/docs` — Documentation index
- `/docs/[slug]` — Individual doc pages (rendered from MDX in `src/content/docs/`)

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [Tailwind CSS](https://tailwindcss.com) 4
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) for MDX rendering
- [Headless UI](https://headlessui.dev) for accessible components
