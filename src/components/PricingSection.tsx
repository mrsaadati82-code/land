import { useState, useEffect } from 'react';

function CountdownTimer() {
  const [time, setTime] = useState({ h: 5, m: 47, s: 33 });
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 5; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      <span className="text-orange-400 text-sm font-bold">⏰ قیمت ویژه تا:</span>
      {[time.h, time.m, time.s].map((val, i) => (
        <span key={i} className="flex items-center gap-1">
          <span className="bg-orange-500 text-white font-black text-base px-2 py-1 rounded-lg min-w-[2rem] text-center">
            {pad(val)}
          </span>
          {i < 2 && <span className="text-orange-400 font-black">:</span>}
        </span>
      ))}
    </div>
  );
}

const features = [
  '✅ صفحه پرداخت مدرن و سریع',
  '✅ کارت به کارت با ۸+ تم بانکی',
  '✅ کمپین و تخفیف زمان‌دار',
  '✅ داشبورد مدیریت فارسی',
  '✅ پشتیبانی محصولات فیزیکی',
  '✅ فیلدهای سفارشی نامحدود',
  '✅ ثبت‌نام یک‌مرحله‌ای',
  '✅ آمار و نرخ تبدیل زنده',
  '✅ سازگار با ۹۵٪+ قالب‌ها',
  '✅ آپدیت‌های رایگان مادام‌العمر',
  '✅ پشتیبانی اولویت‌دار تلگرام',
  '✅ نصب و راه‌اندازی رایگان',
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-black/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 section-reveal">
          <span className="inline-block bg-green-500/10 text-green-400 text-sm font-bold px-4 py-2 rounded-full border border-green-500/20 mb-4">
            💰 قیمت‌گذاری
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            یک بار بخرید،
            <span className="text-gradient-orange"> مادام‌العمر</span> استفاده کنید
          </h2>
          <p className="text-gray-400 text-lg">همراه با آپدیت های مستمر در جهت درخواست کاربران</p>
        </div>

        {/* Pricing Card */}
        <div className="section-reveal relative">
          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-orange-500/20 rounded-3xl blur-3xl scale-105" />

          <div className="relative glass-card rounded-3xl overflow-hidden border border-blue-500/30">
            {/* Top Banner */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-center">
              <p className="text-white font-black text-sm">🔥 پیشنهاد ویژه — تخفیف ۳۰٪ برای خریداران اولیه</p>
            </div>

            <div className="p-8">
              {/* Timer */}
              <CountdownTimer />

              {/* Badge */}
              <div className="text-center mb-6">
                <span className="inline-block bg-blue-500/20 text-blue-300 text-xs font-bold px-4 py-1.5 rounded-full border border-blue-500/20">
                  ⭐ نسخه پرو — تمام امکانات
                </span>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <p className="text-gray-400 text-lg line-through mb-1">۹۹۰,۰۰۰ تومان</p>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-5xl sm:text-6xl font-black text-white">۶۹۰,۰۰۰</span>
                  <span className="text-2xl text-gray-400">تومان</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="bg-green-500/20 text-green-400 text-sm font-bold px-3 py-1 rounded-full">یک بار پرداخت</span>
                  <span className="bg-blue-500/20 text-blue-400 text-sm font-bold px-3 py-1 rounded-full">مادام‌العمر</span>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {/* Guarantee */}
              <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-4 mb-6 text-center">
                <p className="text-green-400 font-bold text-sm">🛡️ ضمانت بازگشت پول 6 ماهه</p>
                <p className="text-gray-400 text-xs mt-1">اگه راضی نبودید، کامل برگشت می‌دیم — بدون سوال</p>
              </div>

              {/* CTA */}
              <button className="btn-primary w-full py-5 rounded-2xl text-white font-black text-xl flex items-center justify-center gap-3 pulse-glow">
                <span>🛒</span>
                <span>خرید فوری در راست چین</span>
                <span>←</span>
              </button>

              {/* Trust row */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-gray-400 text-xs">
                <span>🔒 پرداخت امن</span>
                <span>⚡ نصب فوری</span>
                <span>📞 پشتیبانی تیکتی سریع</span>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison */}
        <div className="mt-12 section-reveal">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-white font-black text-lg text-center mb-6">مقایسه با ووکامرس عادی</h3>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-gray-400 text-xs font-bold"></div>
              <div className="text-center">
                <span className="text-gray-400 text-xs bg-white/5 px-2 py-1 rounded-lg">ووکامرس عادی</span>
              </div>
              <div className="text-center">
                <span className="text-blue-400 text-xs bg-blue-500/10 px-2 py-1 rounded-lg border border-blue-500/20">پرداخت سریع</span>
              </div>

              {[
                ['نرخ تبدیل', '۲۵-۳۵٪', '۵۵-۷۵٪ 🚀'],
                ['زمان خرید', '۵-۸ دقیقه', 'زیر ۳۰ ثانیه ⚡'],
                ['ترک سبد', '۷۰٪+', 'زیر ۳۰٪ ✅'],
                ['کارت به کارت', 'ندارد ❌', 'حرفه‌ای ✅'],
                ['تایمر تخفیف', 'ندارد ❌', 'پیشرفته ✅'],
                ['داشبورد فارسی', 'انگلیسی ❌', 'کامل فارسی ✅'],
              ].map(([label, old, newVal], i) => (
                <>
                  <div key={`label-${i}`} className="text-gray-400 text-xs py-2 border-b border-white/5 flex items-center">{label}</div>
                  <div key={`old-${i}`} className="text-gray-500 text-xs py-2 border-b border-white/5 text-center flex items-center justify-center">{old}</div>
                  <div key={`new-${i}`} className="text-green-400 text-xs py-2 border-b border-white/5 text-center flex items-center justify-center font-bold">{newVal}</div>
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
