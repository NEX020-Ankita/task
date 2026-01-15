# Deployment Guide

## Deploy to Vercel (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit - NebulaFinserv redesign"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your site will be live in minutes!

## Deploy to Netlify

1. **Build the project**
```bash
npm run build
```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Or connect your GitHub repository

## Environment Variables

No environment variables required for this project.

## Custom Domain

After deployment, you can add a custom domain in your hosting platform's settings.

## Performance Tips

- Images are optimized automatically by Next.js
- Static pages are pre-rendered for fast loading
- Tailwind CSS is purged in production
- GSAP animations are optimized for performance

## Monitoring

Consider adding:
- Google Analytics
- Vercel Analytics
- Sentry for error tracking
