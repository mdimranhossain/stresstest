# Deployment Quick Start Guide

This guide provides step-by-step instructions for deploying the PC Stress Test application online.

## Option 1: Netlify (Recommended - 2 minutes)

**Prerequisites:** GitHub account

1. **Push to GitHub**
   - Create a GitHub repository
   - Push all files to `main` branch
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/stress-test.git
   git push -u origin main
   ```

2. **Deploy on Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select GitHub and authorize
   - Choose your stress-test repository
   - Leave build settings as default
   - Click "Deploy site"

3. **Access Your App**
   - Your app is live at `https://[your-site-name].netlify.app`
   - Share the link anywhere!

---

## Option 2: Vercel (2 minutes)

**Prerequisites:** GitHub account

1. **Push to GitHub** (see Option 1 steps 1)

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Access Your App**
   - Your app is live at `https://[project-name].vercel.app`

---

## Option 3: GitHub Pages (3 minutes)

1. **Create Repository**
   - Create a GitHub repository named `yourusername.github.io`
   - Clone it locally

2. **Add Files**
   - Copy all files to the repository folder
   - ```bash
     git add .
     git commit -m "Add stress test app"
     git push origin main
     ```

3. **Access Your App**
   - Available at `https://yourusername.github.io`

---

## Option 4: Docker (For VPS/Cloud)

**Create `Dockerfile`:**
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
```

**Build & Run:**
```bash
docker build -t stress-test .
docker run -p 80:80 stress-test
```

---

## Option 5: AWS S3 + CloudFront

1. **Create S3 Bucket**
   - Enable static website hosting
   - Upload all files

2. **Create CloudFront Distribution**
   - Point to S3 bucket
   - Set default root to `index.html`

3. **Access via CloudFront URL**

---

## Option 6: Traditional Shared Hosting

1. **Upload Files via FTP**
   - Connect via FileZilla or cPanel File Manager
   - Upload all files to `public_html` or `www` folder

2. **Access via Domain**
   - Visit `https://yourdomain.com`

---

## Post-Deployment

### Test Your Deployment
```bash
# Test the deployed URL
curl https://your-deployed-app.com

# Or open in browser and verify:
# - Page loads without errors
# - All buttons are clickable
# - Tests run properly
```

### Performance Optimization
- Enable GZIP compression (most providers do this automatically)
- Use CDN (Netlify, Vercel do this automatically)
- Cache busting: Add version parameter if needed

### Security
- Ensure HTTPS is enabled (automatic on Netlify/Vercel)
- Test in browser DevTools for console errors
- No sensitive data stored (it's client-side only)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| 404 errors on reload | Check `netlify.toml` or `vercel.json` is present |
| Page shows blank | Clear browser cache, check console (F12) |
| Tests won't run | Check browser console for JavaScript errors |
| Slow performance | Reduce test intensity or check network tab |

---

## Cost Comparison

| Platform | Cost | Bandwidth | Notes |
|----------|------|-----------|-------|
| Netlify | Free | 100GB/mo | Recommended |
| Vercel | Free | 100GB/mo | Great alternative |
| GitHub Pages | Free | Unlimited | Limited features |
| AWS S3 | ~$0.50/GB | Pay per use | Most complex |
| Shared Hosting | $3-10/mo | Unlimited | Most accessible |

---

## Custom Domain (Optional)

### On Netlify:
1. Site settings → Domain management
2. Add custom domain
3. Update DNS at registrar (provide Netlify nameservers or CNAME)

### On Vercel:
1. Project settings → Domains
2. Add domain
3. Update DNS settings

---

## Monitoring & Analytics

### Enable Built-in Analytics:

**Netlify:** Automatically enabled

**Vercel:** Go to Analytics → Enable

This shows:
- Page views
- Deployment history
- Performance metrics

---

## Scaling

For high traffic:

1. **Increase CDN**: Netlify/Vercel auto-scale
2. **Add caching**: Set in config files
3. **Monitor**: Check analytics dashboard
4. **Upgrade**: Most services auto-scale for free tier

---

## Contact & Support

- **Netlify Support**: [support.netlify.com](https://support.netlify.com)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **GitHub Help**: [docs.github.com](https://docs.github.com)

---

**Next Steps:**
1. Choose your deployment platform
2. Follow the corresponding section above
3. Test your deployment
4. Share the link with others!

---

**Tips for Best Results:**
- Test locally first (`npm start`)
- Use the free tier to start
- Monitor performance in first week
- Upgrade if needed (rarely needed for this app)
