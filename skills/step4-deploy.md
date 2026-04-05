# Cinematic Sites

## Step 4: Deploy to Vercel

Deploy the completed cinematic website to Vercel for free hosting with custom domain support.

### Prerequisites

- Vercel CLI installed: `npm i -g vercel`
- Vercel account linked: `vercel login`
- Built site in output folder

### Deploy Command

```bash
cd output/[project-name]
vercel --prod --yes
```

### Project Structure for Deploy

```
output/[project-name]/
├── index.html          # Single-file website
├── assets/
│   ├── hero-video.mp4  # Generated scene
│   ├── frame_001.jpg   # Extracted frames
│   ├── frame_002.jpg
│   └── ...
└── vercel.json         # Optional config
```

### Vercel Config (optional)

```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ],
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Custom Domain Setup

1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add domain: `clientbusiness.com`
3. Update DNS:
   - A Record: `76.76.21.21`
   - CNAME: `cname.vercel-dns.com`

### Post-Deploy Checklist

- [ ] Site loads under 3 seconds
- [ ] All videos play correctly
- [ ] Mobile layout works
- [ ] SEO meta tags present
- [ ] SSL certificate active
- [ ] Custom domain resolves (if configured)

### HARD RULES

1. **Always deploy with `--prod`** — no preview links for final delivery
2. **Test locally first** — `npx serve .` before deploying
3. **Verify mobile** — check on real device or DevTools
4. **Share URL immediately** — client gets the link in chat
5. **Keep project name clean** — lowercase, hyphens, no spaces
