export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/50 via-purple-950/30 to-orange-950/20" />
      <div className="hero-blob w-96 h-96 bg-blue-600 top-0 right-0 opacity-20" />
      <div className="hero-blob w-96 h-96 bg-orange-500 bottom-0 left-0 opacity-15" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-8 section-reveal">
          <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
          <span className="text-orange-300 text-sm font-bold">آماده تحول در فروشتون هستید؟</span>
        </div>

        {/* Title */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 section-reveal leading-tight">
          آماده‌اید فروش‌تون رو
          <br />
          <span className="shimmer-text">چند برابر کنید؟</span>
        </h2>

        <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto section-reveal leading-relaxed">
          همین الان بیش از ۱۸۰ فروشنده موفق دارند با افزونه پرداخت سریع بیشتر می‌فروشند.
          <br />
          <strong className="text-white">شما هم می‌تونید!</strong>
        </p>

        {/* Main CTA */}
        <div className="section-reveal mb-8">
          <button className="btn-primary inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-white font-black text-xl shadow-2xl pulse-glow">
            <span>⚡</span>
            <span>همین الان افزونه پرداخت سریع رو نصب کنید</span>
            <span>←</span>
          </button>
        </div>

        {/* Price reminder */}
        <div className="section-reveal mb-10">
          <p className="text-gray-400 text-sm">
            فقط <strong className="text-white text-lg">۶۹۰,۰۰۰ تومان</strong> — یک بار پرداخت — مادام‌العمر استفاده کنید
          </p>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap justify-center gap-6 section-reveal">
          {[
            { icon: '🛡️', text: 'ضمانت بازگشت وجه راست چین' },
            { icon: '🔒', text: 'پرداخت کاملاً امن' },
            { icon: '⚡', text: 'نصب فوری' },
            { icon: '💬', text: 'پشتیبانی ۲۴/۷ تیکت' },
            { icon: '🔄', text: 'آپدیت مادام‌العمر' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        {/* Metrics */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 section-reveal">
          {[
            { value: '۱۸۰+', label: 'فروشنده فعال', color: 'text-blue-400' },
            { value: '۴۲٪', label: 'افزایش فروش', color: 'text-green-400' },
            { value: '۷۰٪', label: 'کاهش ترک سبد', color: 'text-orange-400' },
            { value: '۴.۹⭐', label: 'رضایت کاربران', color: 'text-yellow-400' },
          ].map((m, i) => (
            <div key={i} className="glass-card rounded-2xl p-4 text-center">
              <div className={`text-2xl font-black ${m.color}`}>{m.value}</div>
              <div className="text-gray-400 text-xs mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
