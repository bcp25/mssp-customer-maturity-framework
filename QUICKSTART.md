# Quick Start Guide - MSSP Customer Maturity Framework Website

## Immediate Next Steps (30 Minutes Total)

### 1. Test Locally (5 minutes)

**Option A: Python (Easiest)**
```bash
# Navigate to your downloaded files
cd path/to/downloaded/files

# Start server (Python 3)
python3 -m http.server 8000

# Open browser to: http://localhost:8000
```

**Option B: VS Code**
```bash
# Install "Live Server" extension
# Right-click index.html → "Open with Live Server"
```

### 2. Register Domain (10 minutes)

**Recommended Domain**: msspcustomermaturity.com

**Where to buy**:
1. **Namecheap** (namecheap.com) - $12.98/year
   - Simple interface
   - Free WhoisGuard privacy
   - Easy DNS management

2. **Cloudflare** (cloudflare.com/products/registrar) - $10.77/year
   - At-cost pricing
   - Built-in DDoS protection
   - Best if you want Cloudflare Pages later

3. **Google Domains** (domains.google.com) - $12/year
   - Clean interface
   - Google ecosystem integration

**Steps**:
- Search for "msspcustomermaturity.com"
- Purchase (use privacy protection)
- Don't configure DNS yet (we'll do that after Netlify)

### 3. Create GitHub Repository (5 minutes)

```bash
# In your project folder
git init
git add .
git commit -m "Initial commit - MSSP framework site"

# Go to github.com/new
# Create repository: mssp-customer-maturity-framework
# Make it PUBLIC (required for free Netlify)

# Connect and push
git remote add origin https://github.com/YOUR_USERNAME/mssp-customer-maturity-framework.git
git branch -M main
git push -u origin main
```

### 4. Deploy to Netlify (10 minutes)

1. **Sign up**: netlify.com (use GitHub login)

2. **Deploy**:
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub
   - Select your repository
   - Build settings: Leave everything blank
   - Click "Deploy"

3. **Wait**: 30-60 seconds for first deploy

4. **Test**: Visit the netlify.app URL provided

### 5. Connect Domain (15 minutes + DNS propagation)

**In Netlify**:
- Site settings → Domain management
- "Add custom domain"
- Enter: msspcustomermaturity.com
- Follow DNS instructions

**At your registrar** (Namecheap example):
- Advanced DNS → Add New Record
- Type: A Record, Host: @, Value: (Netlify IP)
- Type: CNAME, Host: www, Value: (your-site.netlify.app)

**Wait**: 5-60 minutes for DNS propagation

**Verify**: whatsmydns.net

### 6. Enable HTTPS (Automatic)

- Netlify auto-provisions SSL after DNS works
- Check: Site settings → Domain management → HTTPS
- Should show "SSL/TLS certificate" as active
- Force HTTPS redirect: ON

## Troubleshooting Quick Fixes

**Site not loading locally?**
- Check: index.html, app.jsx, styles.css all in same folder
- Try different port: `python3 -m http.server 3000`
- Check browser console (F12) for errors

**GitHub push failed?**
- Generate personal access token: github.com/settings/tokens
- Use token as password when prompted
- Or use SSH keys instead

**DNS not working?**
- Wait longer (can take 24-48 hours)
- Verify records exactly match Netlify's instructions
- Clear browser cache (Ctrl+Shift+Delete)

**HTTPS not activating?**
- Ensure DNS is fully propagated first
- Try "Verify DNS configuration" in Netlify
- Contact Netlify support if 24+ hours

## First Customizations

After site is live, you might want to:

### Update Email Link
In `app.jsx`, find:
```jsx
<a href="mailto:bryant.pritchard@outlook.com">
```
This already has your email, so you're good!

### Test Contact Flow
1. Visit your site
2. Scroll to Contact section
3. Click email link
4. Verify it opens your email client
5. Test the "Copy Address" button

### Update Copyright Year (if needed)
In `app.jsx`, find the Footer component:
```jsx
<p>© {new Date().getFullYear()} Bryant Pritchard</p>
```
This auto-updates each year!

## Post-Launch Checklist

- [ ] Site loads on desktop
- [ ] Site loads on mobile
- [ ] All navigation links work
- [ ] Email link works
- [ ] Copy button works
- [ ] HTTPS shows padlock icon
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Share with a colleague for feedback
- [ ] Update LinkedIn profile with site URL
- [ ] Share on LinkedIn (optional)

## Getting Help

**Netlify Issues**: docs.netlify.com/get-started
**DNS Issues**: Check registrar's help docs
**React Errors**: Open browser console (F12)
**General Questions**: bryant.pritchard@outlook.com (your own email!)

## What You've Built

You now have:
- ✅ Professional portfolio site
- ✅ Framework showcase with interactive components
- ✅ Security-hardened deployment (CSP, HSTS, etc.)
- ✅ Free hosting (100GB/month bandwidth)
- ✅ Automatic HTTPS
- ✅ Global CDN delivery
- ✅ Privacy-first (no tracking)
- ✅ Mobile responsive
- ✅ SEO optimized

**Total Time Investment**: ~60 minutes
**Total Annual Cost**: ~$12-15 (domain only)
**Maintenance**: Minimal (update content as needed)

## Next Steps

Once live, consider:
1. Submit to Google Search Console
2. Add to LinkedIn profile
3. Include in email signature
4. Reference in proposals/presentations
5. Monitor Netlify analytics (optional $9/month)
6. Collect feedback from MSSP peers

---

**You're ready to launch!** Follow the steps above and you'll be live within the hour.

Questions? Everything is documented in DEPLOYMENT.md.

Good luck! 🚀
