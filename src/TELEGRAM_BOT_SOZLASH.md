# 📱 Telegram Bot Sozlash Yo'riqnomasi

Saytingizdan kelgan xabarlarni avtomatik qabul qilish uchun quyidagi 3 bosqichni bajaring:

---

## 📋 1-BOSQICH: Bot Yaratish

1. Telegram'da **@BotFather** ni oching
2. Quyidagi buyruqni yuboring:
   ```
   /newbot
   ```
3. Bot uchun nom kiriting:
   ```
   Mening Saytim Xabarlari
   ```
4. Bot uchun username kiriting (bot bilan tugashi kerak):
   ```
   my_website_messages_bot
   ```
5. **BotFather sizga TOKEN beradi!** Uni saqlang:
   ```
   Misol: 1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
   ```

---

## 🆔 2-BOSQICH: Chat ID ni Topish

Sizning Telegram ID raqamingizni topish uchun:

### Usul 1: @userinfobot orqali
1. Telegram'da **@userinfobot** ni oching
2. Botga `/start` yuboring
3. Sizga **ID** raqamingizni ko'rsatadi
   ```
   Misol: 123456789
   ```

### Usul 2: @getmyid_bot orqali
1. Telegram'da **@getmyid_bot** ni oching
2. Botga `/start` yuboring
3. **Your user ID** ni ko'rsatadi

---

## ⚙️ 3-BOSQICH: Saytga Tokenlarni Qo'yish

1. `/components/Contact.tsx` faylini oching
2. 46-47 qatorlarda quyidagi qismni toping:

```typescript
const BOT_TOKEN = 'SIZNING_BOT_TOKEN'; // BotFather'dan olgan tokenni shu yerga qo'ying
const CHAT_ID = 'SIZNING_CHAT_ID'; // Sizning Telegram ID
```

3. Tokenlarni o'zgartiring:

```typescript
const BOT_TOKEN = '1234567890:ABCdefGHIjklMNOpqrsTUVwxyz'; // Sizning haqiqiy token
const CHAT_ID = '123456789'; // Sizning haqiqiy ID
```

4. Faylni saqlang!

---

## ✅ 4-BOSQICH: Botni Ishga Tushirish

1. Yaratgan botingizga o'ting (Telegram'da)
2. `/start` buyrug'ini yuboring
3. Bu bot bilan sizning o'rtangizdagi aloqani ochadi

---

## 🎯 Qanday Ishlaydi?

1. Mijoz saytingizda formani to'ldiradi
2. "Yuborish" tugmasini bosadi
3. **SIZ TELEGRAM'DA DARHOL XABAR OLASIZ!** 📨

Xabar formati:
```
🎯 Yangi buyurtma!

👤 Ism: Jasur Aliyev
📞 Telefon: +998 90 123 45 67
💼 Xizmat: Professional
📝 Xabar: Landing page kerak

⏰ Sana: 26.11.2025, 14:30
```

---

## 🔒 Xavfsizlik

- Bot tokenni **hech kimga ko'rsatmang**
- GitHub'ga yuklamasdan oldin tokenni o'chiring
- Production'da environment variable ishlatish tavsiya etiladi

---

## ❓ Muammolar?

### Bot xabar yubormayapti?
1. Bot tokenni to'g'ri kiritdingizmi?
2. Chat ID to'g'rimi?
3. Botga `/start` buyrug'ini yubordingizmi?

### Xatolik ko'rsatmoqda?
- Brauzer konsolini tekshiring (F12)
- Token va Chat ID ni qayta kiriting
- Internetga ulanganingizni tekshiring

---

## 🚀 Qo'shimcha Imkoniyatlar

Bot ishlashga tushgandan keyin qo'shish mumkin:
- Foto va file yuborish
- Inline tugmalar (Javob berish, Rad etish)
- Adminlar uchun ko'p foydalanuvchilar
- Xabarlarni ma'lumotlar bazasiga saqlash
- Statistika va hisobotlar

---

**Omad! Bot muvaffaqiyatli ishlashi uchun barcha bosqichlarni to'liq bajaring.** 🎉
