const benefits = [
  {
    icon: '⚡',
    title: 'خرید در کمتر از ۳۰ ثانیه',
    desc: 'کاربر فقط نام، موبایل و پرداخت رو وارد می‌کنه. هیچ فرم اضافه‌ای، هیچ صفحه‌ای بیشتر.',
    color: 'from-yellow-500 to-orange-500',
    glow: 'rgba(251, 146, 60, 0.2)',
  },
  {
    icon: '🚀',
    title: 'دسترسی فوری به دوره',
    desc: 'بعد از پرداخت موفق، لینک دوره بلافاصله فعال می‌شه. بدون انتظار، بدون تأخیر.',
    color: 'from-blue-500 to-cyan-500',
    glow: 'rgba(59, 130, 246, 0.2)',
  },
  {
    icon: '💳',
    title: 'کارت به کارت بدون دردسر',
    desc: 'با ۸ تم بانکی آشنای ایرانی + تایمر هوشمند + آپلود آسان رسید. حرفه‌ای‌ترین سیستم ایران.',
    color: 'from-purple-500 to-pink-500',
    glow: 'rgba(168, 85, 247, 0.2)',
  },
  {
    icon: '⏰',
    title: 'کمپین زمان‌دار بسازید',
    desc: 'مثل دیجی‌کالا! تخفیف محدود با تایمر شمارش معکوس. فروش‌تون رو ۳ برابر کنید.',
    color: 'from-red-500 to-rose-500',
    glow: 'rgba(239, 68, 68, 0.2)',
  },
  {
    icon: '📦',
    title: 'حتی محصولات فیزیکی',
    desc: 'آدرس، کد ملی، کد پستی، استان، شهر — همه رو با فیلدهای سفارشی راحت جمع کنید.',
    color: 'from-green-500 to-emerald-500',
    glow: 'rgba(34, 197, 94, 0.2)',
  },
  {
    icon: '📊',
    title: 'داشبورد فارسی کاربرپسند',
    desc: 'نرخ تبدیل، درآمد امروز، سفارشات کارت به کارت و کمپین‌های فعال رو یکجا ببینید.',
    color: 'from-indigo-500 to-blue-600',
    glow: 'rgba(99, 102, 241, 0.2)',
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16 section-reveal">
          <span className="inline-block bg-blue-500/10 text-blue-400 text-sm font-bold px-4 py-2 rounded-full border border-blue-500/20 mb-4">
            💡 چرا پرداخت سریع؟
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            چرا فروشندگان عاشق
            <span className="text-gradient-orange"> پرداخت سریع </span>
            شدن؟
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            همه چیزهایی که برای فروش بیشتر نیاز دارید در یک افزونه ساده و قدرتمند
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="section-reveal card-hover glass-card rounded-2xl p-6 group cursor-default"
              style={{ transitionDelay: `${i * 0.1}s`, animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${b.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {b.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-300 transition-colors">{b.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 section-reveal">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500/10 to-orange-500/10 border border-white/10 rounded-2xl px-8 py-4">
            <span className="text-2xl">🎯</span>
            <p className="text-white font-medium">
              کاهش <strong className="text-orange-400">۷۰٪</strong> ترک سبد خرید و افزایش <strong className="text-green-400">۴۲٪</strong> نرخ تبدیل در اولین ماه
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
