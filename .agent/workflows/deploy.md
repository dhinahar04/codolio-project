---
description: How to deploy the Skull Code platform
---

# Deployment Guide

Follow these steps to deploy your project. We recommend using **Vercel** or **Netlify** for the easiest experience.

## Locally Building (Optional)
Before deploying, it's good practice to ensure the build works locally:

1. Open your terminal in the project root.
2. Run `npm run build`.
3. If successful, a `dist` folder will be created.

## Deploying to Vercel (Recommended)
// turbo
1. Install the Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the root of your project.
3. Follow the prompts to link your account and deploy.
4. Your project will be live at a `.vercel.app` URL.

## Deploying to Netlify
1. Build the project locally: `npm run build`.
2. Install the Netlify CLI: `npm i -g netlify-cli`
3. Run `netlify deploy --dir=dist`.
4. Follow the prompts to authorize and deploy.

## Manual Upload
You can also drag and drop the `dist` folder to the [Netlify Drop](https://app.netlify.com/drop) or [Vercel Dashboard](https://vercel.com/import).

> [!IMPORTANT]
> Since this is a Client-Side Rendered (CSR) app, ensure your hosting provider handles client-side routing. On Vercel, this is automatic. On Netlify, you may need a `_redirects` file with: `/* /index.html 200`.
