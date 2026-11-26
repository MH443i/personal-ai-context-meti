<div dir="rtl">

# 🫀 اطلس تشریح بدن انسان — نسخه فارسی

یک اپلیکیشن وب تعاملی و سه‌بعدی برای بررسی ساختمان بدن انسان، به زبان فارسی و راست‌به‌چپ. بیش از **۲٬۲۳۴ ساختار تشریحی** با مدل کامل اسکلت، عضلات و اندام‌ها، به‌همراه جست‌وجوی زنده، حالت انفکاک اجزا (Exploded View)، تم روشن/تاریک و تجربه‌ی کاملاً موبایل‌دوست.

**▶ اجرای زنده:** `https://MH443i.github.io/personal-ai-context-meti/` *(بعد از فعال‌شدن GitHub Pages)*

## ✨ امکانات

- 🔍 جست‌وجوی زنده بین ۳٬۴۳۲ مفهوم تشریحی (FMA)
- 💥 انفکاک اجزای بدن با اسلایدر میزان بازشدن
- 🦴 نمایش لایه‌ای: اسکلت، عضلات و اندام‌ها با سوییچ‌های مستقل
- 🌙 تم تاریک و روشن کامل (شامل صحنه‌ی سه‌بعدی)
- 📱 رابط کاملاً فارسی، راست‌به‌چپ و بهینه برای موبایل
- ⚡ رندر سه‌بعدی سبک و روان با Three.js

## 🚀 اجرا روی سیستم خودت

```bash
npm install
npm run dev
```

سپس مرورگر را روی `http://localhost:5173` باز کنید.

برای ساخت نسخه‌ی نهایی:

```bash
npm run build
```

خروجی در پوشه‌ی `dist/` ساخته می‌شود.

## 📂 ساختار مخزن

| مسیر | توضیح |
|---|---|
| `index.html` ، `assets/` ، `models/` ، `fonts/` | نسخه‌ی آماده (بیلد نهایی) که مستقیم اجرا می‌شود |
| `human-atlas/` | سورس‌کد کامل پروژه (TypeScript + Vite + Three.js) |
| `dl/` | فایل‌های قابل دانلود (سورس‌کد پروژه) |
| `ATTRIBUTION.md` | اعتبار داده‌های تشریحی |

## 🧠 منبع داده

داده‌های هندسی از پایگاه **[BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)** © The Database Center for Life Science، تحت پروانه **CC BY 4.0** استفاده شده است. جزئیات کامل در [`ATTRIBUTION.md`](ATTRIBUTION.md).

این ابزار صرفاً آموزشی است و ابزار بالینی نیست.

---

</div>

# 🫀 Human Anatomy Atlas — Persian Edition

An interactive 3D web app for exploring human anatomy, fully localized in Persian (RTL). Over **2,234 anatomical structures** with complete skeleton, muscle and organ models, live search, exploded-view mode, light/dark themes, and a mobile-first experience.

**▶ Live demo:** `https://MH443i.github.io/personal-ai-context-meti/` *(once GitHub Pages is enabled)*

## ✨ Features

- 🔍 Live search across 3,432 anatomical concepts (FMA)
- 💥 Exploded view with an adjustable separation slider
- 🦴 Layer toggles: skeleton, muscles and organs
- 🌙 Full dark & light themes (including the 3D scene)
- 📱 RTL Persian UI, mobile-first
- ⚡ Lightweight, smooth Three.js rendering

## 🚀 Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

Production build:

```bash
npm run build
```

Output is written to `dist/`.

## 📂 Repository layout

| Path | Description |
|---|---|
| `index.html` , `assets/` , `models/` , `fonts/` | Production build — serves as-is |
| `human-atlas/` | Full source code (TypeScript + Vite + Three.js) |
| `dl/` | Downloadable artifacts (project source) |
| `ATTRIBUTION.md` | Anatomy data attribution |

## 🧠 Data source

Geometry data comes from **[BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)** © The Database Center for Life Science, licensed under **CC BY 4.0**. See [`ATTRIBUTION.md`](ATTRIBUTION.md) for details.

This tool is educational only and is not a clinical device.

---

Built with ML AI Code.
