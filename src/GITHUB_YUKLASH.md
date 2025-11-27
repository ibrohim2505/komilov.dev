# 📤 Saytni GitHub'ga Yuklash (Qadamma-Qadam)

## 🎯 2 TA OSON USUL:

---

## ✅ **USUL 1: GitHub Desktop (Eng Oson)** - TAVSIYA ETILADI

### 1️⃣ **GitHub Desktop Yuklab Olish**
- Havola: https://desktop.github.com
- Windows/Mac uchun bepul

### 2️⃣ **GitHub'ga Ro'yxatdan O'tish**
- https://github.com ga kiring
- Sign Up → Email, Username, Password kiriting
- Email'ni tasdiqlang

### 3️⃣ **GitHub Desktop'da Login**
- GitHub Desktop'ni oching
- "Sign in to GitHub.com" tugmasini bosing
- Browser'da avtomatik ochiladi → "Authorize desktop" bosing

### 4️⃣ **Loyihani Qo'shish**
1. GitHub Desktop'da: **File → Add Local Repository**
2. **Choose** tugmasini bosing
3. Loyiha papkangizni tanlang (barcha fayllar turgan papka)
4. Agar "not a Git repository" xabari chiqsa → **"create a repository"** ni bosing

### 5️⃣ **Repository Yaratish**
1. **Name:** `webcraft-hub-landing` (yoki istalgan nom)
2. **Description:** `Professional Telegram bot va web sayt yaratish xizmati`
3. **Git Ignore:** None (bizda allaqachon bor)
4. **License:** None
5. **"Create Repository"** tugmasini bosing

### 6️⃣ **Commit Qilish**
1. Pastda **"Summary"** maydoniga yozing: `Birinchi yuklash`
2. **"Commit to main"** tugmasini bosing

### 7️⃣ **GitHub'ga Yuklash**
1. Yuqorida **"Publish repository"** tugmasini bosing
2. **Name:** `webcraft-hub-landing`
3. **Description:** Avvalgi kabi
4. ☐ **Keep this code private** (agar shaxsiy bo'lishini istasangiz ✅)
5. **"Publish Repository"** tugmasini bosing

### ✅ **TAYYOR!** 🎉

Saytingiz GitHub'da:
```
https://github.com/SIZNING-USERNAME/webcraft-hub-landing
```

---

## ✅ **USUL 2: Git Command Line** (Agar Git o'rnatgan bo'lsangiz)

### 1️⃣ **Git O'rnatish** (agar yo'q bo'lsa)
- Windows: https://git-scm.com/download/win
- Mac: `brew install git` yoki https://git-scm.com

### 2️⃣ **GitHub'da Repository Yaratish**
1. https://github.com ga kiring
2. **"New"** tugmasini bosing (yoki https://github.com/new)
3. **Repository name:** `webcraft-hub-landing`
4. **Description:** `Professional Telegram bot va web sayt yaratish xizmati`
5. **Public** yoki **Private** tanlang
6. ☐ **Initialize this repository with a README** (BELGILAMANG!)
7. **"Create repository"** tugmasini bosing

### 3️⃣ **Loyiha Papkasida Terminal Oching**

**Windows:**
- Loyiha papkasini oching
- Manzil satrida `cmd` yozing va Enter bosing

**Mac/Linux:**
- Terminal oching
- `cd /path/to/webcraft-hub-landing` (papka yo'lini kiriting)

### 4️⃣ **Git Buyruqlari**

```bash
# Git'ni boshlash
git init

# GitHub user ma'lumotlarini sozlash (birinchi marta)
git config --global user.name "Ismingiz"
git config --global user.email "sizning@email.com"

# Barcha fayllarni qo'shish
git add .

# Commit qilish
git commit -m "Birinchi yuklash"

# Branch nomini main qilish
git branch -M main

# GitHub'ni ulash (USERNAME'ni o'zgartiring!)
git remote add origin https://github.com/USERNAME/webcraft-hub-landing.git

# GitHub'ga yuklash
git push -u origin main
```

**Eslatma:** `USERNAME` ni o'z GitHub username'ingiz bilan almashtiring!

### 5️⃣ **Parol So'ralsa**

GitHub hozir **Personal Access Token** talab qiladi:

1. GitHub'da: **Settings → Developer settings → Personal access tokens → Tokens (classic)**
2. **"Generate new token (classic)"** bosing
3. **Note:** `Git access`
4. **Expiration:** 90 days (yoki No expiration)
5. ✅ **repo** (barcha repo checkboxlari)
6. **"Generate token"** tugmasini bosing
7. **TOKENNI NUSXA OLING!** (ikkinchi marta ko'rinmaydi)
8. Git parol so'raganda **TOKEN**ni kiriting (parol o'rniga)

### ✅ **TAYYOR!** 🎉

---

## 🌐 **Endi Vercel'ga Ulash**

GitHub'ga yuklaganingizdan keyin:

1. **Vercel'ga kiring:** https://vercel.com
2. **"Continue with GitHub"** bosing
3. **"New Project"** → GitHub repository'ni tanlang
4. **"Import"** → **"Deploy"** bosing
5. **TAYYOR!** 🎉

Saytingiz link:
```
https://webcraft-hub-landing.vercel.app
```

---

## 🔄 **Yangilanishlarni Yuklash**

### GitHub Desktop orqali:
1. O'zgarishlar avtomatik ko'rinadi
2. **"Summary"** yozing: `Yangilash`
3. **"Commit to main"** → **"Push origin"**

### Git Command orqali:
```bash
git add .
git commit -m "Yangilash"
git push
```

**Vercel avtomatik yangilanadi!** ✨

---

## ❓ **Muammolar?**

### "Permission denied" xatosi:
- Personal Access Token yarating (yuqoridagi ko'rsatma)

### "Repository not found":
- Repository nomini tekshiring
- Username to'g'rimi?

### "Git is not recognized":
- Git o'rnatilmagandir → https://git-scm.com

---

## 📞 **Yordam:**
- Telegram: @manager_komilov
- Email: 23komilov@gmail.com

---

## 🎯 **Qisqacha:**

1. ✅ GitHub Desktop yuklab oling (yoki Git)
2. ✅ GitHub'ga repository yarating
3. ✅ Kodingizni yuklang
4. ✅ Vercel'ga ulang
5. ✅ **TAYYOR!** Link oling 🚀

**OMAD!** 🎉
