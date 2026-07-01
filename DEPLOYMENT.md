# Deployment Checklist

## Pre-Deployment

### SEO & Metadata ✓
- [x] Meta title optimized (60 chars)
- [x] Meta description optimized (155 chars)
- [x] OpenGraph tags configured
- [x] Twitter Card tags configured
- [x] Structured data (JSON-LD) added
- [x] Sitemap.xml configured
- [x] robots.txt configured
- [x] Canonical URLs set

### Performance ✓
- [x] Next.js config optimized with compression
- [x] Image optimization configured
- [x] Security headers configured
- [x] Cache-Control headers set
- [x] Source maps disabled in production
- [x] Bundle analyzed (no unused dependencies)

### Accessibility ✓
- [x] ARIA labels present (15+ attributes)
- [x] Semantic HTML used throughout
- [x] Mobile menu has proper accessibility
- [x] Form inputs labeled correctly
- [x] Color contrast meets WCAG standards
- [x] Keyboard navigation works

### Responsiveness ✓
- [x] Tested on mobile (375px)
- [x] Tested on tablet (768px)
- [x] Tested on desktop (1920px)
- [x] All sections respond properly
- [x] No horizontal scroll on mobile
- [x] Touch targets are adequate (48px+)

### Security ✓
- [x] Security headers configured
- [x] X-Frame-Options set
- [x] X-Content-Type-Options set
- [x] CSP headers ready (in next.config)
- [x] No sensitive data in frontend code
- [x] Environment variables use .env.local

### Code Quality ✓
- [x] No console.log statements left
- [x] No dummy/placeholder content remains
- [x] No broken links
- [x] All fonts loaded
- [x] No unused imports
- [x] TypeScript strict mode ready

## Deployment Steps

### 1. Environment Variables
```bash
# Create .env.local with production values
cp .env.example .env.local
# Edit .env.local with actual values
```

### 2. Test Build Locally
```bash
pnpm install
pnpm run build
pnpm start
```

### 3. Deploy to Vercel
```bash
# Option A: Connect GitHub repository (recommended)
# 1. Push to GitHub
# 2. Import project at vercel.com
# 3. Set environment variables in Vercel dashboard

# Option B: Deploy via CLI
vercel --prod
```

### 4. Configure Domain
1. Add custom domain in Vercel dashboard
2. Update DNS records to point to Vercel
3. Enable automatic HTTPS
4. Update NEXT_PUBLIC_BASE_URL in environment

### 5. Verify Deployment
- [ ] Home page loads
- [ ] All sections visible
- [ ] Navigation works
- [ ] Mobile menu works
- [ ] Contact form accessible
- [ ] Performance metrics acceptable (LCP < 2.5s)
- [ ] SEO tags in page source
- [ ] sitemap.xml accessible
- [ ] robots.txt accessible

### 6. Post-Deployment
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Monitor Core Web Vitals
- [ ] Check error logs
- [ ] Enable analytics if needed
- [ ] Set up error monitoring (e.g., Sentry)

## Performance Targets

- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Time to Interactive (TTI)**: < 3.5s
- **Lighthouse Score**: > 90 (all categories)

## Monitoring

### Vercel Analytics
- Available in Vercel dashboard
- Tracks Core Web Vitals automatically
- Shows performance trends

### Google Search Console
- Monitor search performance
- Check for crawl errors
- View indexed pages
- Manage sitemaps

### Google Analytics 4 (Optional)
To add GA4:
1. Create GA4 property
2. Add `NEXT_PUBLIC_GA_ID` to environment variables
3. Add tracking code to layout.tsx

## Troubleshooting

### Build Fails
- Check Node version (should be 18+)
- Clear `node_modules` and reinstall
- Check for TypeScript errors: `pnpm run build`

### Performance Issues
- Check Vercel Analytics dashboard
- Review Core Web Vitals
- Check for large images or bundles
- Verify caching headers are working

### SEO Not Showing
- Wait 1-2 weeks for indexing
- Check Google Search Console for issues
- Verify sitemap is submitted
- Check robots.txt allows crawling

## Files Modified for Production

- `next.config.mjs` - Performance and security config
- `app/layout.tsx` - Enhanced metadata and structured data
- `app/sitemap.ts` - Dynamic sitemap generation
- `public/robots.txt` - Search engine crawler instructions
- `vercel.json` - Vercel deployment config
- `.env.example` - Environment variable template

## Support

For deployment issues:
1. Check Vercel documentation: https://vercel.com/docs
2. Check Next.js documentation: https://nextjs.org/docs
3. Review error logs in Vercel dashboard
4. Contact Vercel support if needed
