const testimonials = [
  {
    name: 'علی رضایی',
    role: 'مدرس دوره‌های دیجیتال مارکتینگ',
    avatar: '👨‍💼',
    rating: 5,
    text: 'از وقتی پرداخت سریع رو نصب کردم، نرخ ترک سبد خریدم نصف شد. در عین سادگی فرم زیبایی داره. دیگه برگشت به ووکامرس قدیمی برام ممکن نیست!',
    highlight: 'نرخ ترک سبد ۵۰٪ کمتر شد',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'سارا احمدی',
    role: 'صاحب فروشگاه لوازم آرایشی',
    avatar: '👩‍🦰',
    rating: 5,
    text: 'کمپین زمان‌دارش فوق‌العاده است. فروش محصولاتم تو ۴۸ ساعت آخر کمپین ۳ برابر شد! تایمر شمارش معکوس واقعاً جادو می‌کنه.',
    highlight: 'فروش ۳ برابر در کمپین',
    color: 'from-pink-500 to-rose-500',
  },
  {
    name: 'محمد کریمی',
    role: 'مربی فیتنس آنلاین',
    avatar: '🏋️',
    rating: 5,
    text: 'سیستم کارت به کارت ایرانیش عالیه. مشتری‌هام راحت رسید رو آپلود می‌کنن و من با یه کلیک تأیید می‌کنم. خیلی راحت‌تر از قبل!',
    highlight: 'مدیریت کارت به کارت آسان',
    color: 'from-green-500 to-emerald-500',
  },
  {
    name: 'نگار محمدی',
    role: 'طراح و فروشنده دوره‌های گرافیک',
    avatar: '👩‍🎨',
    rating: 5,
    text: 'نصبش خیلی ساده بود و تیم پشتیبانی سریع جواب داد. داشبورد فارسی‌ش خیلی قشنگ‌تر از پنل‌های ووکامرس قدیمیه. کاملاً توصیه می‌کنم!',
    highlight: 'پشتیبانی سریع و حرفه‌ای',
    color: 'from-purple-500 to-violet-500',
  },
  {
    name: 'امیر حسینی',
    role: 'فروشنده محصولات فیزیکی',
    avatar: '📦',
    rating: 5,
    text: 'اینکه فرم اختصاصی برای محصولات فیزیکی هم کار کنه فوق العادست، فیلدهای آدرس و کد ملیش عالیه. همه چیز یه‌جا جمعه.',
    highlight: 'برای محصولات فیزیکی هم عالیه',
    color: 'from-orange-500 to-yellow-500',
  },
  {
    name: 'فاطمه رستمی',
    role: 'مدرس زبان انگلیسی آنلاین',
    avatar: '👩‍🏫',
    rating: 5,
    text: 'با ۶۲ دانشجوی جدید توی یه ماه اول. قبلاً حداکثر ۳۵ نفر بود. پرداخت سریع واقعاً فروش رو تغییر داد.',
    highlight: ' ۷۷٪ دانشجو بیشتر',
    color: 'from-indigo-500 to-blue-500',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <div className="text-center mb-16 section-reveal">
          <span className="inline-block bg-yellow-500/10 text-yellow-400 text-sm font-bold px-4 py-2 rounded-full border border-yellow-500/20 mb-4">
            ⭐ نظرات فروشندگان
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            آنچه فروشندگان ما
            <span className="text-gradient-orange"> می‌گویند</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            بیش از ۱۸۰ فروشنده موفق از افزونه پرداخت سریع استفاده می‌کنند
          </p>
        </div>

        {/* Stars Row */}
        <div className="flex justify-center gap-1 mb-8 section-reveal">
          {Array(5).fill(null).map((_, i) => (
            <span key={i} className="text-2xl text-yellow-400">★</span>
          ))}
          <span className="text-white font-bold mr-2 self-center">۴.۹ از ۵</span>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="section-reveal card-hover glass-card rounded-2xl p-5 group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Quote mark */}
              <div className="text-4xl text-blue-400/20 font-serif mb-3">"</div>

              {/* Rating */}
              <div className="flex gap-0.5 mb-3">
                {Array(t.rating).fill(null).map((_, j) => (
                  <span key={j} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {t.text}
              </p>

              {/* Highlight */}
              <div className={`bg-gradient-to-r ${t.color} p-px rounded-xl mb-4`}>
                <div className="bg-gray-900 rounded-xl px-3 py-2">
                  <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                    ✨ {t.highlight}
                  </p>
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-xl`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
