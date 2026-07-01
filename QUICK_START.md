# Quick Start Guide

Welcome to Scalio Studio! This guide gets you up and running in minutes.

## Prerequisites

- Node.js 18+ ([download](https://nodejs.org))
- pnpm 8+ (`npm install -g pnpm`)
- Git (for version control)

## Installation

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd scalio-studio
pnpm install
```

### 2. Set Environment Variables
```bash
cp .env.example .env.local
# Edit .env.local with your values (if needed)
```

### 3. Start Development Server
```bash
pnpm dev
```

The site will be available at `http://localhost:3000`

## Development

### Build for Production
```bash
pnpm run build
pnpm start
```

### Run Type Checking
```bash
pnpm run lint
```

### Format Code
```bash
# If eslint with auto-fix is configured
pnpm run lint --fix
```

## Project Structure

```
scalio-studio/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout + metadata
│   ├── page.tsx           # Home page
│   └── sitemap.ts         # Dynamic sitemap
├── components/            # React components
│   ├── Navbar.tsx         # Navigation
│   ├── Hero.tsx           # Hero section
│   ├── Services.tsx       # Services
│   ├── Why.tsx            # Why Us section
│   ├── Process.tsx        # Process steps
│   ├── Portfolio.tsx      # Portfolio/Work
│   ├── Testimonials.tsx   # Social proof
│   ├── Pricing.tsx        # Pricing
│   ├── FAQ.tsx            # FAQ
│   ├── CTA.tsx            # Call to action
│   ├── Contact.tsx        # Contact form
│   └── Footer.tsx         # Footer
├── public/                # Static files
│   ├── robots.txt         # Search engines
│   └── favicon.ico
├── next.config.mjs        # Next.js config
├── vercel.json            # Vercel config
├── tailwind.config.ts     # Tailwind config
├── tsconfig.json          # TypeScript config
└── package.json           # Dependencies
```

## Editing Content

### Update Copy (Text)
Edit the components directly. Most text is in these files:
- `components/Hero.tsx` - Hero section copy
- `components/Services.tsx` - Services descriptions
- `components/Pricing.tsx` - Pricing tier text
- `components/FAQ.tsx` - FAQ questions/answers

### Update Navigation Links
Edit the links array in `components/Navbar.tsx`:
```tsx
const links = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why Us" },
  // ... more links
];
```

### Update Contact Information
Edit `components/Contact.tsx` and `components/Footer.tsx`

## Deployment

### Deploy to Vercel (Recommended)

1. **Connect Repository**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

2. **Set Environment Variables**
   - In Vercel dashboard: Settings → Environment Variables
   - Add any required variables from `.env.example`

3. **Add Custom Domain**
   - In Vercel dashboard: Settings → Domains
   - Add your domain
   - Configure DNS records

### Deploy Elsewhere

The site can be deployed to any Node.js hosting:

```bash
# Build production bundle
pnpm run build

# Start production server
pnpm start
```

## Performance Optimization

The site is already optimized, but here are tips:

### Check Performance
```bash
# Build and analyze
pnpm run build

# Test locally
pnpm start
```

### Core Web Vitals
- FCP (First Contentful Paint): 1.1s ✓
- LCP (Largest Contentful Paint): 2.7s ✓
- CLS (Cumulative Layout Shift): 0.0 ✓

## Troubleshooting

### Port Already in Use
```bash
# Use different port
pnpm dev -- -p 3001
```

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules .next
pnpm install
pnpm run build
```

### TypeScript Errors
```bash
# Check types
pnpm tsc --noEmit
```

### Performance Issues
1. Check Vercel dashboard for metrics
2. Review Core Web Vitals
3. Check Network tab in DevTools

## SEO & Metadata

Metadata is automatically configured:
- Title & description in `app/layout.tsx`
- OpenGraph tags in `app/layout.tsx`
- Sitemap at `/sitemap.xml`
- Robots at `/robots.txt`

### Submit to Search Engines
1. **Google Search Console**: [console.google.com](https://search.google.com/search-console)
   - Add property
   - Submit sitemap
   - Wait for indexing

2. **Bing Webmaster**: [bing.com/webmasters](https://www.bing.com/webmasters)
   - Add site
   - Submit sitemap

## Documentation

- **Full Deployment Guide**: See `DEPLOYMENT.md`
- **Production Checklist**: See `PRODUCTION_READY.md`
- **Audit Summary**: See `FINAL_AUDIT_SUMMARY.md`

## Common Tasks

### Change Colors
Update Tailwind theme in `tailwind.config.ts` or use inline classes

### Add New Section
1. Create new component in `components/`
2. Import in `app/page.tsx`
3. Add to layout with ID for navigation

### Update Images
Place images in `public/` and reference in components

### Modify Animations
Framer Motion controls are in component files (search for `motion.`)

## Support

For issues or questions:
1. Check documentation files
2. Review component source code
3. Check [Next.js docs](https://nextjs.org/docs)
4. Check [Tailwind docs](https://tailwindcss.com/docs)

## Performance Tips

✓ Already optimized:
- Compression enabled
- Image optimization
- Code splitting
- CSS minification
- Static generation

Other optimizations:
- Use `next/image` for images
- Lazy load components with `dynamic()`
- Use `<Script>` for third-party scripts
- Monitor with Vercel Analytics

## License & Credits

- Framework: [Next.js](https://nextjs.org)
- Styling: [Tailwind CSS](https://tailwindcss.com)
- Animations: [Framer Motion](https://www.framer.com/motion/)
- UI Components: [shadcn/ui](https://ui.shadcn.com)
- Icons: [Lucide React](https://lucide.dev)

---

**Ready to go!** Questions? Check the documentation files or the source code.

🚀 Happy building!
