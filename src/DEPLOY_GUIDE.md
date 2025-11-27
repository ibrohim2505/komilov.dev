# 🚀 Saytni Vercel'ga Deploy Qilish (BEPUL)

## 📋 Kerakli Narsalar:
- GitHub akkaunt (bepul)
- Vercel akkaunt (bepul)
- 5-10 daqiqa vaqt ⏰

---

## 🎯 USUL 1: GitHub + Vercel (Eng Oson) - TAVSIYA ETILADI

### 1️⃣ **GitHub'ga Kod Yuklash**

1. **GitHub'ga kiring:** https://github.com
2. Yangi repository yarating:
   - Nomi: `webcraft-hub-landing`
   - Public/Private: **Public** tanlang
   - README: **Add a README** belgilanmasin
3. Barcha kodlaringizni GitHub'ga yuklang:

```bash
# Terminal/CMD'da (agar Git o'rnatilgan bo'lsa):
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SIZNING-USERNAME/webcraft-hub-landing.git
git push -u origin main
```

**GitHub Desktop** orqali ham bo'ladi (osonroq):
- GitHub Desktop yuklab oling: https://desktop.github.com
- "Add existing repository" bosing
- Papkangizni tanlang va "Publish repository" bosing

---

### 2️⃣ **Vercel'ga Ulash**

1. **Vercel'ga kiring:** https://vercel.com
2. **"Continue with GitHub"** tugmasini bosing
3. **"New Project"** tugmasini bosing
4. GitHub repositoriyangizni qidiring: `webcraft-hub-landing`
5. **"Import"** tugmasini bosing
6. Sozlamalar (default qoldiring):
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   ```
7. **"Deploy"** tugmasini bosing
8. **TAYYOR!** 🎉 1-2 daqiqada saytingiz tayyor bo'ladi

**Sizning linkingiz:**
```
https://webcraft-hub-landing.vercel.app
```
yoki
```
https://webcraft-hub-landing-yourname.vercel.app
```

---

## 🎯 USUL 2: Vercel CLI (Tezkor)

Agar Git yoki GitHub ishlatishni xohlamasangiz:

### 1️⃣ **Node.js o'rnatish** (agar yo'q bo'lsa)
- Yuklab olish: https://nodejs.org (LTS versiya)

### 2️⃣ **Vercel CLI o'rnatish**
```bash
npm install -g vercel
```

### 3️⃣ **Deploy qilish**
Loyiha papkasida terminalni oching va:

```bash
# Vercel'ga login
vercel login

# Deploy qilish (birinchi marta)
vercel

# Savollar:
# - Set up and deploy? YES
# - Which scope? ENTER
# - Link to existing project? NO  
# - Project name? ENTER (default)
# - Directory? ./ (ENTER)
# - Override settings? NO

# Production'ga deploy
vercel --prod
```

**TAYYOR!** Sizga link beriladi! 🎉

---

## 🎯 USUL 3: Zip Yuklash (Eng Oddiy)

1. **Barcha fayllarni ZIP'ga qo'ying**
2. **Vercel'ga kiring:** https://vercel.com
3. **ZIP faylni tortib tashlang** (drag & drop)
4. **TAYYOR!**

---

## 🌐 Domenni Keyinchalik Ulash

Domen sotib olgandan keyin (masalan: `webcrafthub.uz`):

1. Vercel Dashboard'ga kiring
2. Loyihangizni oching
3. **Settings** → **Domains**
4. Domeningizni kiriting: `webcrafthub.uz`
5. DNS sozlamalarini ko'rsatilganidek o'zgartiring
6. **TAYYOR!** 10-60 daqiqada ishlaydi

---

## 🔧 Yangilanishlarni Deploy Qilish

**GitHub orqali:**
- Faqat GitHub'ga push qiling, Vercel avtomatik yangilanadi! ✨

**Vercel CLI orqali:**
```bash
vercel --prod
```

---

## 📞 Yordam Kerakmi?

**Savollaringiz bo'lsa:**
- Telegram: @manager_komilov
- Email: 23komilov@gmail.com

---

## ✅ Deploy Qilish Natijasi:

- ✅ Bepul hosting
- ✅ HTTPS (SSL) avtomatik
- ✅ Tez yuklash (CDN)
- ✅ Avtomatik yangilanishlar
- ✅ `yourproject.vercel.app` link
- ✅ Keyinchalik domen ulash mumkin

---

**OMAD TILAYMIZ!** 🚀🎉
