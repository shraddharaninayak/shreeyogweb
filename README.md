# Shreeyog Builders & Developers

Marketing website for Shreeyog Builders & Developers, Nashik. Built with React and Vite, deployed on Vercel.

## Pages

Home, About, Projects, Gallery and a page for each project under `/projects/<name>`.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Structure

| Path | Contents |
|---|---|
| `src/App.jsx` | Routes |
| `src/pages/` | Pages, with project pages in `pages/projects/` |
| `src/components/` | Shared parts: navigation, footer, enquiry form and others |
| `src/styles/` | Page and project styles |
| `public/style.css` | Site-wide styles, colour tokens and footer |
| `public/images/`, `public/projects/` | Images, video and brochures |

## Common changes

- **Colours:** the tokens are at the top of `public/style.css`. `--crimson` now holds walnut brown and `--marigold` champagne tan. Many project stylesheets also use hex values directly.
- **New project:** add the page in `src/pages/projects/`, its route in `src/App.jsx`, and its entry in the `PROJECTS` list in `src/components/Footer.jsx`. Add it to the Projects page too.

## Deployment

Hosted on Vercel. `vercel.json` sends page routes to the app so direct links work.

---

Designed and developed by [Bootstack](https://www.thebootstack.io/).
