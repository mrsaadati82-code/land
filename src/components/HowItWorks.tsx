const steps = [
  {
    step: '۱',
    icon: '🖱️',
    title: 'یک کلیک برای شروع',
    desc: 'کاربر روی «خرید سریع» کلیک می‌کنه و مستقیم به صفحه پرداخت تمیز هدایت می‌شه. بدون سبد خرید، بدون صفحه‌های اضافه!',
    detail: 'ریدایرکت فوری به صفحه پرداخت اختصاصی',
    color: 'from-blue-600 to-blue-400',
    delay: '0',
  },
  {
    step: '۲',
    icon: '📝',
    title: 'اطلاعات پایه + کد تخفیف',
    desc: 'نام، موبایل و ایمیل رو وارد می‌کنه. اگه کد تخفیف داره، اینجا اعمال می‌شه. کاربران جدید بدون نیاز به ثبت‌نام جداگانه!',
    detail: 'برای کاربران موجود: فقط موبایل کافیه',
    color: 'from-purple-600 to-purple-400',
    delay: '0.15',
  },
  {
    step: '۳',
    icon: '💳',
    title: 'پرداخت و دسترسی آنی',
    desc: 'پرداخت آنلاین یا کارت به کارت. بعد از تأیید، دسترسی به محصول بلافاصله فعال می‌شه. کاربر راضی، فروشنده خوشحال!',
    detail: 'آنلاین: دسترسی فوری | کارت به کارت: بعد از تأیید رسید',
    color: 'from-green-600 to-green-400',
    delay: '0.3',
  },
];



export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <div className="text-center mb-16 section-reveal">
          <span className="inline-block bg-green-500/10 text-green-400 text-sm font-bold px-4 py-2 rounded-full border border-green-500/20 mb-4">
            🔄 نحوه عملکرد
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            <span className="text-gradient-blue">۳ گام ساده</span>
            <br />
            از کلیک تا دسترسی فوری
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            هیچ صفحه اضافی، هیچ فرم پیچیده‌ای. فقط ۳ گام تا خرید موفق.
          </p>
        </div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-l from-purple-500/50 to-blue-500/50 z-0" />

          {steps.map((step, i) => (
            <div
              key={i}
              className="section-reveal relative z-10"
              style={{ transitionDelay: `${step.delay}s` }}
            >
              <div className="card-hover glass-card rounded-2xl p-6 h-full border border-white/5 group">
                {/* Step number */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    {step.icon}
                  </div>
                  <span className={`text-5xl font-black bg-gradient-to-br ${step.color} bg-clip-text text-transparent opacity-30`}>
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-white font-black text-xl mb-3 group-hover:text-blue-300 transition-colors">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{step.desc}</p>

                {/* Detail badge */}
                <div className={`bg-gradient-to-r ${step.color} p-0.5 rounded-xl`}>
                  <div className="bg-gray-900 rounded-xl px-3 py-2">
                    <p className="text-gray-300 text-xs">ℹ️ {step.detail}</p>
                  </div>
                </div>
              </div>

              {/* Arrow for mobile */}
              {i < 2 && (
                <div className="flex justify-center mt-4 lg:hidden">
                  <svg className="w-6 h-6 text-blue-400 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Result */}
        <div className="mt-12 section-reveal">
          <div className="text-center">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-2xl px-8 py-5">
              <span className="text-4xl">🎉</span>
              <div className="text-right">
                <p className="text-white font-black text-xl">تمام!</p>
                <p className="text-gray-400 text-sm">هیچ صفحه اضافی، هیچ فرم پیچیده‌ای. فقط فروش!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
