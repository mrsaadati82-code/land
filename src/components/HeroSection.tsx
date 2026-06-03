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
    <div className="flex items-center gap-2 bg-black/30 rounded-2xl px-4 py-3 border border-orange-500/30">
      <span className="text-orange-400 text-sm font-bold">⏰ پیشنهاد ویژه تمام می‌شه:</span>
      {[time.h, time.m, time.s].map((val, i) => (
        <span key={i} className="flex items-center gap-1">
          <span className="bg-orange-500 text-white font-black text-lg px-2 py-1 rounded-lg min-w-[2.2rem] text-center">
            {pad(val)}
          </span>
          {i < 2 && <span className="text-orange-400 font-black text-lg">:</span>}
        </span>
      ))}
    </div>
  );
}

function MockCheckout() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev >= 3 ? 1 : prev + 1));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card rounded-3xl p-6 w-full max-w-sm mx-auto float-animation shadow-2xl border border-blue-500/20">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center text-sm">⚡</div>
          <span className="text-sm font-bold text-white">پرداخت سریع</span>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                step >= s ? 'bg-blue-400' : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product */}
      <div className="bg-white/5 rounded-2xl p-4 mb-4 flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-xl">🎓</div>
        <div className="flex-1">
          <p className="text-white text-sm font-bold">دوره آموزش دیجیتال مارکتینگ</p>
          <p className="text-gray-400 text-xs mt-0.5">دسترسی فوری پس از پرداخت</p>
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-xs line-through">۱,۵۰۰,۰۰۰</p>
          <p className="text-green-400 font-black text-base">۹۸۰,۰۰۰ ت</p>
        </div>
      </div>

      {/* Steps */}
      {step === 1 && (
        <div className="space-y-3 slide-up">
          <p className="text-xs text-blue-400 font-bold mb-3">📋 مرحله ۱: اطلاعات شما</p>
          <div className="bg-white/5 rounded-xl px-3 py-2.5 border border-white/10 flex items-center gap-2">
            <span className="text-gray-400 text-sm">👤</span>
            <span className="text-gray-400 text-sm">علی رضایی</span>
          </div>
          <div className="bg-white/5 rounded-xl px-3 py-2.5 border border-white/10 flex items-center gap-2">
            <span className="text-gray-400 text-sm">📱</span>
            <span className="text-gray-400 text-sm">۰۹۱۲•••••••</span>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-3 slide-up">
          <p className="text-xs text-orange-400 font-bold mb-3">🎁 مرحله ۲: کد تخفیف</p>
          <div className="bg-white/5 rounded-xl px-3 py-2.5 border border-orange-500/30 flex items-center justify-between">
            <span className="text-orange-400 text-sm font-bold">FAST30</span>
            <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-lg">۳۰٪ تخفیف ✓</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">قیمت نهایی:</span>
            <span className="text-green-400 font-black">۶۸۶,۰۰۰ تومان</span>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="space-y-3 slide-up">
          <p className="text-xs text-green-400 font-bold mb-3">💳 مرحله ۳: پرداخت</p>
          <div className="bank-card p-4 rounded-xl">
            <div className="flex justify-between items-start mb-4">
              <span className="text-white/80 text-xs">بانک ملت</span>
              <div className="w-8 h-5 bg-white/30 rounded" />
            </div>
            <p className="text-white font-mono text-sm tracking-widest">۶۱۰۴ •••• •••• ۷۸۴۳</p>
            <div className="flex justify-between items-center mt-3">
              <span className="text-white/60 text-xs">مبلغ: ۶۸۶,۰۰۰ ت</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            </div>
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 text-center">
            <span className="text-green-400 text-sm font-bold">✅ پرداخت موفق! دسترسی فوری فعال شد</span>
          </div>
        </div>
      )}

      <button className="btn-primary w-full mt-4 py-3 rounded-xl text-white font-bold text-sm">
        {step === 1 ? 'ادامه ←' : step === 2 ? 'تأیید و پرداخت ←' : '🎉 ورود به دوره'}
      </button>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-grid">
      {/* Blobs */}
      <div className="hero-blob w-96 h-96 bg-blue-600 top-20 right-[-100px]" />
      <div className="hero-blob w-80 h-80 bg-orange-500 bottom-20 left-[-80px]" />
      <div className="hero-blob w-64 h-64 bg-purple-600 top-1/2 left-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-blue-300 text-sm font-medium">افزونه وردپرس | ووکامرس</span>
              <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">جدید</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4">
              <span className="text-white">پرداخت سریع،</span>
              <br />
              <span className="shimmer-text">فروش بیشتر،</span>
              <br />
              <span className="text-white">مشتری راضی‌تر</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              دیگر کاربرانتون رو تو صفحات پیچیده ووکامرس گم نکنید!
              <br />
              با <strong className="text-blue-400">«افزونه پرداخت سریع»</strong> فرایند خرید رو به یک تجربه لذت‌بخش و آنی تبدیل کنید.
            </p>

            {/* Timer */}
            <div className="mb-6">
              <CountdownTimer />
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a href="#pricing" className="btn-primary flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-black text-lg shadow-xl">
                <span>⚡</span>
                <span>همین حالا نصب کنید</span>
              </a>
              <a href="#demo" className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-lg">
                <span>▶</span>
                <span>دمو زنده ببینید</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: '👥', text: 'بیش از ۱۸۰ فروشنده فعال' },
                { icon: '📈', text: 'میانگین افزایش فروش ۴۲٪' },
                { icon: '🛡️', text: 'پشتیبانی حرفه‌ای ایرانی' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span className="text-gray-300 text-sm">{item.icon} {item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Mock Checkout */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-sm">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-blue-500/20 rounded-3xl blur-3xl scale-110" />
              <MockCheckout />
              {/* Stats floating badges */}
              <div className="absolute -right-4 top-8 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg animate-bounce">
                ✅ پرداخت موفق!
              </div>
              <div className="absolute -left-4 bottom-16 glass-card text-white text-xs font-bold px-3 py-2 rounded-xl border border-blue-500/30">
                ⏱️ کمتر از ۳۰ ثانیه
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
