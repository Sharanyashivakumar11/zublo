# Deployment Guide - Zublo Landing Page

## 🚀 Quick Deploy to Vercel (Recommended - 2 minutes)

### Option 1: GitHub Integration (Easiest)

1. **Go to [vercel.com](https://vercel.com)** and sign up/login with your GitHub account
2. **Click "Add New Project"**
3. **Import your repository**: Select `Sharanyashivakumar11/zublo`
4. **Configure** (auto-detected):
   - Framework Preset: **Vite**
   - Build Command: `npm run build` ✅
   - Output Directory: `dist` ✅
   - Install Command: `npm install` ✅
5. **Click "Deploy"**

That's it! Your site will be live in ~30 seconds with:
- ✅ Free HTTPS domain (e.g., `zublo.vercel.app`)
- ✅ Global CDN (Edge Network)
- ✅ Automatic deployments on every `git push`
- ✅ Preview deployments for pull requests

### Option 2: Vercel CLI

```bash
# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

## 📝 Custom Domain (Optional)

After deployment:
1. Go to your project settings on Vercel
2. Click "Domains"
3. Add your custom domain (e.g., `zublo.com`)
4. Follow DNS instructions

## 🔄 Automatic Deployments

Once connected to GitHub, every push to `main` branch automatically:
- Builds your site
- Deploys to production
- Updates the live site

## 📊 Performance

Your site will be:
- **Static** - Pre-rendered HTML/CSS/JS
- **CDN-backed** - Served from 100+ global edge locations
- **Fast** - Automatic optimizations (compression, caching)
- **Free** - Vercel's free tier is generous for static sites

## 🎯 Alternative Free Hosting Options

If you prefer other platforms:

### Netlify
- Similar to Vercel
- Drag & drop `dist` folder or connect GitHub
- [netlify.com](https://netlify.com)

### Cloudflare Pages
- Excellent CDN (Cloudflare network)
- Connect GitHub repo
- [pages.cloudflare.com](https://pages.cloudflare.com)

### GitHub Pages
- Free but requires more setup
- Need to configure build workflow

---

**Recommended**: Use Vercel GitHub integration for the easiest setup! 🎉

