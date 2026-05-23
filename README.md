# NexaKit — AI-Powered Digital Product Business

A complete, production-ready Next.js website for selling AI tools, templates, and digital products.

## 🚀 Deploy in 15 Minutes

### Step 1: Install dependencies
```bash
npm install
```

### Step 2: Set up environment variables
```bash
cp .env.example .env.local
```
Edit `.env.local` — for now you can leave everything blank and the site will still work locally.

### Step 3: Run locally
```bash
npm run dev
```
Open http://localhost:3000 — your site is live!

---

## 📦 Deploy to Vercel (Free)

### Method A: One-click via GitHub (Recommended)

1. Push this folder to GitHub:
```bash
git init
git add .
git commit -m "Initial NexaKit launch"
# Create repo at github.com/new, then:
git remote add origin https://github.com/YOUR_USERNAME/nexakit.git
git branch -M main
git push -u origin main
```

2. Go to **vercel.com** → Sign up free → "Add New Project" → Import your GitHub repo → Click **Deploy**

That's it. Your site is live in ~2 minutes at a `.vercel.app` URL.

### Method B: Vercel CLI
```bash
npm install -g vercel
vercel
```
Follow the prompts. Done.

---

## 🔑 Optional: Connect Real Services

Add these to Vercel dashboard → Settings → Environment Variables:

| Variable | Where to get it | What it does |
|----------|----------------|--------------|
| `CONVERTKIT_API_KEY` | convertkit.com → Account → API | Newsletter signups |
| `CONVERTKIT_FORM_ID` | Your ConvertKit form URL | Which form to subscribe to |
| `RESEND_API_KEY` | resend.com (free tier) | Contact form emails |

**The site works perfectly without these** — newsletter/contact just logs to console in dev.

---

## 🛍️ Set Up Your Products

1. Create account at **gumroad.com** (free)
2. Create your first product → Upload a PDF
3. Copy the product URL
4. Update `src/lib/products.ts` — change `gumroadUrl` for each product
5. Redeploy (push to GitHub → Vercel auto-deploys)

---

## 📁 Key Files to Customize

| File | What to change |
|------|----------------|
| `src/lib/products.ts` | Your actual products, prices, Gumroad URLs |
| `src/lib/blog.ts` | Your blog post titles and content |
| `src/components/sections/Hero.tsx` | Headline and CTA text |
| `src/components/sections/Testimonials.tsx` | Real customer testimonials |
| `src/app/layout.tsx` | Site title, description, domain |

---

## 🌐 Custom Domain (Optional)

In Vercel dashboard → Your project → Settings → Domains → Add your domain.
Point your DNS to Vercel's nameservers. Takes ~24 hours to propagate.

Free domain options: `.is-a.dev`, Freenom, or buy `.com` at Namecheap (~$10/yr)

---

## Tech Stack
- **Next.js 14** (App Router)
- **Tailwind CSS** (styling)
- **Framer Motion** (animations)
- **TypeScript** (type safety)
- **Vercel** (hosting — free)
- **Gumroad** (product sales — free + 10% fee)

