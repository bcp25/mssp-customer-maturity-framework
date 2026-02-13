# MSSP Customer Maturity Framework - Deployment Guide

## Overview
This is your complete, production-ready website for the MSSP Customer Maturity Framework. The site is built with React (vanilla, no build process needed) and designed for maximum security, performance, and professional presentation.

## Domain Recommendation
**Primary**: msspcustomermaturity.com
- Cost: ~$12-15/year
- Registrar options: Namecheap, Cloudflare, Google Domains

## Hosting: Netlify (Recommended)

### Why Netlify?
- **Free tier**: 100GB bandwidth/month (more than sufficient)
- **Automatic HTTPS**: SSL certificate auto-provisioned
- **Global CDN**: Fast worldwide delivery
- **Git-based deployment**: Push to GitHub → auto-deploy
- **Security headers**: Pre-configured in netlify.toml
- **Zero server management**: Fully managed infrastructure

### Alternative Hosting Options

1. **GitHub Pages** (Free)
   - Pros: Simple, free, GitHub integration
   - Cons: Less control over headers, no server-side redirects
   - Setup: Enable in repo Settings → Pages

2. **Cloudflare Pages** (Free)
   - Pros: Excellent DDoS protection, fast CDN, free
   - Cons: Slightly more complex setup
   - Best for: Maximum security posture

3. **Vercel** (Free tier)
   - Pros: Great developer experience, automatic previews
   - Cons: Overkill for static site
   - Best for: If you plan to add serverless functions later

## Deployment Steps (Netlify - Recommended Path)

### Step 1: Prepare GitHub Repository
```bash
# Initialize git in your project folder
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - MSSP Customer Maturity Framework"

# Create new repository on GitHub (github.com/new)
# Name: mssp-customer-maturity-framework

# Connect and push
git remote add origin https://github.com/YOUR_USERNAME/mssp-customer-maturity-framework.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Netlify

1. **Create Netlify Account**
   - Go to netlify.com
   - Sign up with GitHub (easiest)

2. **Import Repository**
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub
   - Select your repository
   - Build settings:
     - Build command: (leave empty)
     - Publish directory: `.` (root)
   - Click "Deploy site"

3. **Configure Custom Domain**
   - After deployment, go to Site settings → Domain management
   - Click "Add custom domain"
   - Enter: msspcustomermaturity.com
   - Netlify will provide DNS settings

### Step 3: Configure Domain DNS

**At your domain registrar** (Namecheap, Cloudflare, etc.):

Add these DNS records:
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: YOUR-SITE-NAME.netlify.app
```

Note: Netlify will provide exact DNS settings after you add the domain.

### Step 4: Enable HTTPS & Security

1. **HTTPS Certificate**
   - Netlify auto-provisions Let's Encrypt SSL
   - Takes 5-10 minutes after DNS propagation
   - Force HTTPS redirect enabled by default

2. **HSTS Preload** (Optional - for maximum security)
   - After HTTPS works for 1-2 weeks
   - Submit to: hstspreload.org
   - Adds your domain to browser HSTS lists

## Security Hardening Checklist

Your site is pre-configured with:

✅ **Content Security Policy (CSP)** - Prevents XSS attacks
✅ **X-Frame-Options: DENY** - Prevents clickjacking
✅ **X-Content-Type-Options: nosniff** - Prevents MIME sniffing
✅ **Strict-Transport-Security** - Forces HTTPS for 2 years
✅ **Referrer-Policy** - Protects referrer information
✅ **Permissions-Policy** - Disables unnecessary browser APIs
✅ **security.txt** - RFC 9116 compliant security contact
✅ **No analytics/tracking** - Privacy-first approach
✅ **Subresource Integrity (SRI)** - Verified CDN resources

## File Structure
```
/
├── index.html          # Main HTML entry point
├── app.jsx             # React application (all components)
├── styles.css          # Complete styling
├── netlify.toml        # Deployment config with security headers
├── .well-known/
│   └── security.txt    # Security contact info (RFC 9116)
├── DEPLOYMENT.md       # This file
└── README.md           # Project overview
```

## Content Updates

### Updating Framework Content
All content is in `app.jsx`. Key sections:

- **Hero metrics**: Lines 80-90 (SIEM cost reduction, phases)
- **Problem statement**: Lines 150-180 (SCQR pyramid)
- **Growth Engine phases**: Lines 200-220
- **Fulfilment Engine phases**: Lines 222-250
- **Stakeholders**: Lines 300-330
- **About section**: Lines 400-450

### Making Changes
1. Edit files locally
2. Test locally (see Testing section)
3. Commit and push to GitHub
4. Netlify auto-deploys in ~30 seconds

## Local Testing

### Simple HTTP Server (Python)
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Then visit: http://localhost:8000
```

### VS Code Live Server
1. Install "Live Server" extension
2. Right-click index.html → "Open with Live Server"

### Node.js http-server
```bash
npx http-server
```

## Performance Optimization

The site is already optimized:

1. **No build step** - Instant updates
2. **Minimal dependencies** - Only React from CDN
3. **System fonts** - IBM Plex Sans and JetBrains Mono (Google Fonts)
4. **Lazy animations** - Intersection Observer triggers
5. **Image-free design** - Pure CSS visuals

### If Performance Issues Arise:
- Consider self-hosting React instead of CDN
- Add resource hints: `<link rel="preconnect">`
- Implement service worker for offline capability

## SEO Optimization

Already implemented:
- Semantic HTML structure
- Meta descriptions
- Proper heading hierarchy (h1, h2, h3)
- Descriptive page title
- Fast load times
- Mobile responsive

### Next Level SEO (Optional):
1. Add `robots.txt`:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://msspcustomermaturity.com/sitemap.xml
   ```

2. Add `sitemap.xml`:
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://msspcustomermaturity.com/</loc>
       <lastmod>2026-02-13</lastmod>
       <priority>1.0</priority>
     </url>
   </urlset>
   ```

3. Submit to Google Search Console

## Monitoring & Analytics

**Currently**: No tracking (privacy-first)

**If you want basic analytics**:
- Netlify Analytics ($9/month, privacy-focused, no cookies)
- Plausible Analytics ($9/month, GDPR compliant)
- Avoid: Google Analytics (privacy concerns, GDPR issues)

## Maintenance

### Regular Tasks:
1. **Annually**: Renew domain ($12-15)
2. **Quarterly**: Update copyright year in footer
3. **As needed**: Update framework content
4. **Monitor**: Netlify build notifications (email)

### Security Updates:
- React CDN auto-updates (pinned to v18)
- No npm dependencies to maintain
- Security.txt expires: 2027-02-13 (update then)

## Troubleshooting

### "Site not loading after DNS change"
- DNS propagation takes 24-48 hours
- Check: whatsmydns.net
- Clear browser cache

### "HTTPS not working"
- Wait 10 minutes after DNS propagates
- Check Netlify: Site settings → Domain management → HTTPS
- Force renewal if needed

### "Security headers not working"
- Verify netlify.toml is in repository root
- Check deployment log for errors
- Test headers: securityheaders.com

### "React not rendering"
- Check browser console for errors
- Verify all CDN links are accessible
- Ensure app.jsx has no syntax errors

## Going Live Checklist

Before announcing the site:

- [ ] Domain purchased and DNS configured
- [ ] Netlify deployment successful
- [ ] HTTPS working (green padlock)
- [ ] Email link tested (mailto: works)
- [ ] All sections load properly
- [ ] Mobile responsive (test on phone)
- [ ] Security headers verified (securityheaders.com)
- [ ] Performance tested (PageSpeed Insights)
- [ ] Spelling/grammar reviewed
- [ ] LinkedIn profile link updated
- [ ] Business cards ordered (if applicable)

## Cost Summary

**Minimum Annual Cost**: ~$12-15
- Domain registration: $12-15/year
- Netlify hosting: $0 (free tier)
- SSL certificate: $0 (included)
- Total: $12-15/year

**Optional Additions**:
- Netlify Analytics: +$9/month ($108/year)
- Professional email: +$6/month (Google Workspace)

## Support Resources

- **Netlify Docs**: docs.netlify.com
- **React Docs**: react.dev
- **Security Headers**: securityheaders.com
- **Domain Help**: Your registrar's support
- **HSTS Preload**: hstspreload.org

## Future Enhancements

Ideas for future development:

1. **Blog section** - Add framework case studies
2. **Downloads** - PDF version of framework docs
3. **Newsletter signup** - Mailchimp/ConvertKit integration
4. **Testimonials** - When MSSP partners implement
5. **Interactive calculator** - SIEM cost savings estimator
6. **Video demos** - Framework walkthrough recordings

## Contact for Issues

If you encounter deployment issues:
- Check Netlify community forums
- Review GitHub repository issues
- Contact: bryant.pritchard@outlook.com

---

**Last Updated**: February 2026
**Site Version**: 1.0
**Framework Version**: Current
