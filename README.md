# Johnson — موقع جونسون

موقع تعريفي لـ **جونسون**، الوكيل المعتمد لأفلام حماية الطلاء PPF والعازل الحراري والنانو سيراميك.
الموقع مكتوب بالعامية المصرية، واتجاهه من اليمين للشمال (RTL)، ومعمول بـ Next.js.

An informational website for **Johnson** (PPF, thermal tint, nano ceramic), written in Egyptian Arabic, right-to-left, built with Next.js 15.

---

## التشغيل / Running it

محتاج [Node.js](https://nodejs.org) نسخة 20 أو أحدث.

```bash
npm install      # أول مرة بس — تنزيل المكتبات
npm run dev      # تشغيل الموقع على http://localhost:3000
```

| الأمر | بيعمل إيه |
|---|---|
| `npm run dev` | تشغيل نسخة التطوير، وأي تعديل بيظهر فوراً |
| `npm run build` | تجهيز نسخة النشر |
| `npm start` | تشغيل نسخة النشر بعد `build` |

---

## تعديل المحتوى / Editing content

**كل كلام الموقع وبياناته في ملف واحد:** [`lib/content.ts`](lib/content.ts)

| عايز تغيّر | دوّر في `lib/content.ts` على |
|---|---|
| التليفون، الواتساب، الإيميل، العنوان، المواعيد، الخريطة (`mapLink` و`mapEmbed`) | `contact` |
| لينكات السوشيال ميديا | `social` |
| الخدمات | `services` |
| الباقات ومميزاتها | `packages` |
| "ليه جونسون" | `whyUs` |
| الأسئلة الشائعة | `faqs` |
| كلام سلايدر الصفحة الرئيسية | `heroSlides` |
| أجزاء العربية في قسم "دوس على أي حتة" | `zones` |
| الشريط المتحرك | `promises` |

> **ناقص:** الإيميل والعنوان بالتفصيل ومواعيد العمل في `contact`. أي حقل فاضي (`""`) مش بيظهر في الموقع.

### الصور والفيديوهات

- **اللوجو:** `public/logo.png`
- **فيديوهات السلايدر:** `public/videos/hero-1.mp4` لحد `hero-4.mp4`، ومعاها صورة بنفس الاسم `.jpg` بتظهر لحد ما الفيديو يحمّل.
  عشان تبدّل فيديو، حط ملف جديد بنفس الاسم: MP4، مقاس 1920×1080، من غير صوت، وأقل من 10 ميجا.
  الفيديوهات الحالية من [Pexels](https://www.pexels.com/license/) (مجانية للاستخدام التجاري) — اللينكات في `public/videos/README.txt`.

### الأيقونات

كل الأيقونات من مكتبة [react-icons](https://react-icons.github.io/react-icons/) ومتجمعة في [`components/Icon.tsx`](components/Icon.tsx).
عشان تضيف أيقونة: اختارها من الموقع، ضيفها في `import` وفي `icons`، واستخدمها كده `<Icon name="..." />`.

### الألوان والخطوط

- الألوان في أول [`app/globals.css`](app/globals.css) (`--brand` هو الأحمر بتاع اللوجو).
- الخطوط في [`app/layout.tsx`](app/layout.tsx): **Alexandria** للعناوين و**IBM Plex Sans Arabic** للكلام.

---

## هيكل المشروع / Project structure

```
app/
  page.tsx            الصفحة الرئيسية
  about/              مين إحنا
  services/           خدماتنا
  packages/           الباقات
  branches/           فروعنا
  contact/            كلمنا
  layout.tsx          الهيدر والفوتر والخطوط
  globals.css         كل التصميم
components/
  HeroSlider.tsx      سلايدر الفيديو
  ProtectionStudio.tsx  قسم العربية التفاعلي
  Header.tsx · Footer.tsx · WhatsAppFab.tsx · ...
lib/
  content.ts          كل محتوى الموقع
public/
  logo.png
  videos/
```

---

## رفع التعديلات على GitHub / Pushing changes

```bash
git add -A
git commit -m "وصف التعديل"
git push
```
