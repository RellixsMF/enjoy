# 🤖 Minecraft AFK Bot — Aternos uchun

24/7 ishlaydigan Minecraft boti. Render.com + UptimeRobot bilan hech qachon to'xtamaydi.

---

## 📁 Fayllar
- `index.js` — Web server (UptimeRobot uchun)
- `bot.js` — Minecraft bot logikasi
- `render.yaml` — Render.com konfiguratsiyasi

---

## ⚙️ Sozlash (Environment Variables)

| O'zgaruvchi | Misol | Tavsif |
|---|---|---|
| `MC_HOST` | `myserver.aternos.me` | Serveringiz manzili |
| `MC_PORT` | `25565` | Port (odatda 25565) |
| `MC_USERNAME` | `BotNick` | Bot nicki |
| `MC_VERSION` | `1.20.1` | Minecraft versiyasi |
| `RECONNECT_DELAY` | `5000` | Qayta ulanish (ms) |
| `MOVE_INTERVAL` | `3000` | Harakat tezligi (ms) |

---

## 🚀 Render.com ga Deploy qilish

### 1. GitHub ga yuklang
```bash
git init
git add .
git commit -m "first commit"
git remote add origin https://github.com/SIZNING/repo.git
git push -u origin main
```

### 2. Render.com da yarating
1. [render.com](https://render.com) ga kiring
2. **New → Web Service** bosing
3. GitHub repongizni tanlang
4. Quyidagilarni kiriting:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. **Environment Variables** bo'limiga o'ting va sozlamalarni kiriting
6. **Create Web Service** bosing

---

## 📡 UptimeRobot sozlash (bot uxlamasin)

Render free plani 15 daqiqada o'chadi — UptimeRobot bunga yo'l qo'ymaydi:

1. [uptimerobot.com](https://uptimerobot.com) ga kiring
2. **Add New Monitor** bosing
3. Tanlang: **HTTP(s)**
4. URL: `https://SIZNING-APP.onrender.com/ping`
5. Interval: **5 minutes**
6. Save!

---

## 🎮 Bot nima qiladi?

- ✅ Serverga ulanadi
- ✅ `/gamemode creative` yuboradi
- ✅ Doim u yoqdan bu yoqqa aylanib yuradi
- ✅ Kicklansa — 5 sekundda qayta kiradi
- ✅ O'lsa — qayta tug'iladi
- ✅ Ulanish uzilsa — avtomatik qayta ulanadi
- ✅ Web dashboard (`/`) — bot holati ko'rsatiladi

---

## 🔄 Nick / Versiya o'zgartirish

Render.com → Environment Variables ga kiring:
- Nick: `MC_USERNAME` ni o'zgartiring
- Versiya: `MC_VERSION` ni o'zgartiring (masalan `1.19.4`, `1.8.9`)

Saqlash bilan bot avtomatik qayta ishga tushadi.
