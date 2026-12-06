# Aryan Yadav — Developer Portfolio

Personal software engineering portfolio built with **React** and **Vite**, featuring project case studies, live GitHub activity, engineering notes, an experimental lab, and a verified achievements & credentials archive.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Environment Variables (Optional)

See `.env.example` for optional contact form provider configuration (`VITE_WEB3FORMS_ACCESS_KEY`, `VITE_FORMSPREE_ENDPOINT`, or `VITE_CONTACT_API_URL`). Never commit `.env` or `.env.*` files.

## Deployment

- **Vercel:** Configured via `vercel.json` with SPA rewrites, static asset passthrough (`/resume/*`, `/certificates/*`), and HTTP security headers.
- **GitHub Pages:** Supports `/aryan-portfolio` subpath routing for internal navigation and static assets.
