# 🎨 دليل التخصيص

## تخصيص الألوان

### تغيير ألوان الخلفية

في `IntroScreen.tsx`:
\`\`\`tsx
// الحالي
className="... bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400"

// مثال: أزرق إلى أخضر
className="... bg-gradient-to-br from-blue-600 via-cyan-500 to-green-400"
\`\`\`

في `HomeScreen.tsx`:
\`\`\`tsx
// الحالي
className="... bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500"

// مثال: وردي إلى برتقالي
className="... bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500"
\`\`\`

### تغيير ألوان البطاقات

في `BookingScreen.tsx`:
\`\`\`tsx
const cars = [
  {
    id: "economy",
    gradient: "from-blue-400 to-cyan-400", // غيّر هنا
  },
  // ...
]
\`\`\`

---

## تخصيص النصوص

### تغيير اسم التطبيق

في `IntroScreen.tsx`:
\`\`\`tsx
<motion.h1>
  RideNow  {/* غيّر الاسم هنا */}
</motion.h1>
\`\`\`

في `app/layout.tsx`:
\`\`\`tsx
export const metadata: Metadata = {
  title: "RideNow - Your Journey Begins Here", // غيّر العنوان
  description: "...", // غيّر الوصف
};
\`\`\`

### تغيير رسالة الترحيب

في `HomeScreen.tsx`:
\`\`\`tsx
<h1>
  مرحباً بك! 👋  {/* غيّر الترحيب */}
</h1>
<p>
  إلى أين تريد الذهاب اليوم؟  {/* غيّر السؤال */}
</p>
\`\`\`

---

## تخصيص الأنيميشن

### تغيير مدة المقدمة

في `app/page.tsx`:
\`\`\`tsx
useEffect(() => {
  const timer = setTimeout(() => {
    setShowIntro(false);
  }, 3500); // غيّر المدة بالميلي ثانية (3500 = 3.5 ثانية)
  
  return () => clearTimeout(timer);
}, []);
\`\`\`

### تغيير سرعة الأنيميشن

في `IntroScreen.tsx`:
\`\`\`tsx
<motion.div
  initial={{ scale: 0, rotate: -180 }}
  animate={{ scale: 1, rotate: 0 }}
  transition={{
    duration: 1, // غيّر السرعة (بالثواني)
    ease: [0.34, 1.56, 0.64, 1],
  }}
>
\`\`\`

---

## تخصيص الأسعار

في `BookingScreen.tsx`:
\`\`\`tsx
const cars = [
  {
    id: "economy",
    name: "اقتصادي",
    price: "15 ريال", // غيّر السعر
    time: "3 دقائق", // غيّر الوقت
  },
  // ...
]
\`\`\`

---

## إضافة خيارات جديدة

### إضافة نوع سيارة جديد

في `BookingScreen.tsx`:
\`\`\`tsx
const cars = [
  // ... السيارات الموجودة
  {
    id: "vip",
    name: "VIP",
    emoji: "🚙",
    time: "10 دقائق",
    price: "75 ريال",
    gradient: "from-yellow-400 to-amber-400",
  },
]
\`\`\`

### إضافة خدمة جديدة

في `HomeScreen.tsx`:
\`\`\`tsx
<motion.div
  variants={itemVariants}
  whileHover={{ scale: 1.02, y: -2 }}
  className="w-full backdrop-blur-xl bg-white/20 rounded-2xl p-6 shadow-xl border border-white/30 text-right"
>
  <div className="flex items-center justify-between">
    <motion.div
      whileHover={{ rotate: 360 }}
      transition={{ duration: 0.6 }}
      className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-400 rounded-2xl flex items-center justify-center shadow-lg"
    >
      <span className="text-3xl">🛒</span>
    </motion.div>
    <div className="flex-1 mr-4">
      <h3 className="text-white text-xl font-bold mb-1">
        التسوق
      </h3>
      <p className="text-white/80 text-sm">
        اطلب من المتاجر القريبة
      </p>
    </div>
  </div>
</motion.div>
\`\`\`

---

## تخصيص الخطوط

### تغيير الخط

في `app/layout.tsx`:
\`\`\`tsx
import { Cairo } from "next/font/google"; // استبدل Poppins

const cairo = Cairo({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["arabic"],
  variable: "--font-cairo",
});
\`\`\`

ثم في المكونات:
\`\`\`tsx
style={{ fontFamily: "'Cairo', sans-serif" }}
\`\`\`

---

## تخصيص الأيقونات

### تغيير أيقونة السيارة

في `IntroScreen.tsx`:
\`\`\`tsx
<svg viewBox="0 0 100 100">
  {/* غيّر الـ SVG هنا */}
</svg>
\`\`\`

### تغيير الإيموجي

في أي مكون:
\`\`\`tsx
<span className="text-3xl">🚗</span> {/* غيّر الإيموجي */}
\`\`\`

---

## تخصيص التأثيرات الزجاجية

### تغيير درجة التمويه

\`\`\`tsx
// خفيف
className="backdrop-blur-sm bg-white/10"

// متوسط
className="backdrop-blur-md bg-white/20"

// قوي
className="backdrop-blur-xl bg-white/30"

// فائق
className="backdrop-blur-2xl bg-white/40"
\`\`\`

### تغيير الشفافية

\`\`\`tsx
// شفاف جداً
className="bg-white/10"

// شفاف
className="bg-white/20"

// نصف شفاف
className="bg-white/50"

// شبه معتم
className="bg-white/80"
\`\`\`

---

## تخصيص الحدود

### تغيير سماكة الحدود

\`\`\`tsx
// رفيع
className="border border-white/30"

// متوسط
className="border-2 border-white/40"

// سميك
className="border-4 border-white/50"
\`\`\`

### تغيير نصف القطر

\`\`\`tsx
// صغير
className="rounded-lg"

// متوسط
className="rounded-xl"

// كبير
className="rounded-2xl"

// ضخم
className="rounded-3xl"
\`\`\`

---

## تخصيص الظلال

\`\`\`tsx
// خفيف
className="shadow-md"

// متوسط
className="shadow-lg"

// قوي
className="shadow-xl"

// فائق
className="shadow-2xl"

// ملون
className="shadow-lg shadow-purple-500/50"
\`\`\`

---

## تخصيص المسافات

### Padding

\`\`\`tsx
// صغير
className="p-4"

// متوسط
className="p-6"

// كبير
className="p-8"
\`\`\`

### Margin

\`\`\`tsx
// صغير
className="mb-4"

// متوسط
className="mb-6"

// كبير
className="mb-8"
\`\`\`

---

## تخصيص الأحجام

### أحجام النصوص

\`\`\`tsx
// صغير
className="text-sm"

// متوسط
className="text-base"

// كبير
className="text-lg"

// ضخم
className="text-2xl"

// عملاق
className="text-4xl"
\`\`\`

---

## نصائح التخصيص

### 1. احتفظ بنسخة احتياطية
قبل التعديل، انسخ الملف الأصلي:
\`\`\`bash
cp components/HomeScreen.tsx components/HomeScreen.backup.tsx
\`\`\`

### 2. اختبر التغييرات
بعد كل تعديل، تأكد من عمل التطبيق:
\`\`\`bash
npm run build
\`\`\`

### 3. استخدم الألوان المتناسقة
استخدم أدوات مثل:
- [Coolors.co](https://coolors.co)
- [Color Hunt](https://colorhunt.co)

### 4. حافظ على الأداء
- لا تضف أنيميشن كثيرة جداً
- استخدم `backdrop-blur` بحذر
- اختبر على أجهزة مختلفة

### 5. التزم بالتصميم
- حافظ على التناسق
- استخدم نفس الأنماط
- اتبع نظام التصميم

---

## أمثلة جاهزة

### ثيم داكن
\`\`\`tsx
className="bg-gradient-to-br from-gray-900 via-gray-800 to-black"
\`\`\`

### ثيم فاتح
\`\`\`tsx
className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
\`\`\`

### ثيم احترافي
\`\`\`tsx
className="bg-gradient-to-br from-slate-700 via-blue-800 to-indigo-900"
\`\`\`

---

استمتع بالتخصيص! 🎨
