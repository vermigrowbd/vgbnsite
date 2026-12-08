# ভার্মি গ্রো – বাংলা ওয়েবসাইট (React + Vite + Tailwind)

## চালানোর নিয়ম
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # প্রোডাকশন বিল্ড (dist ফোল্ডার)
```
Node.js 18+ লাগবে।

## তথ্য বদলানো
- ফোন, ঠিকানা, WhatsApp নম্বর, পণ্য, স্লাইডার, পুষ্টি উপাদান, FAQ, গ্যালারি – সব `src/config/site.js` ফাইলে।
- ছবি আছে `src/assets/`। একই নামে নতুন ছবি দিলে বদলে যাবে।
- বিভিন্ন সেকশনের লেখা `src/components/` ফোল্ডারের ফাইলে।
- `index.html`, `public/robots.txt`, `public/sitemap.xml`-এ `YOUR-USERNAME/YOUR-REPOSITORY` বদলান এবং লিংক প্রিভিউয়ের জন্য `public/og-image.jpg` (১২০০×৬৩০) দিন।

## GitHub Pages-এ প্রকাশ
1. GitHub-এ repository বানিয়ে `main` branch-এ push করুন।
2. Settings → Pages → Source: **GitHub Actions**।
3. প্রতিবার push করলে `.github/workflows/deploy.yml` নিজে বিল্ড ও ডিপ্লয় করবে।
4. সাইট: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

## কাস্টম ডোমেইন
Pages সেটিংসে ডোমেইন দিন, DNS-এ `CNAME` (`www` → `YOUR-USERNAME.github.io`) বসান, আর workflow-তে `VITE_BASE: /` করুন।

## নোট
- ফর্মটি WhatsApp-এ মেসেজ তৈরি করে (স্ট্যাটিক হোস্টিংয়ে ইমেইল পাঠানো যায় না)।
- দাম ও ব্যবহারের নির্দিষ্ট মাত্রা ইচ্ছে করেই দেওয়া হয়নি।
