const featureGroups = [
  {
    icon: '💎',
    title: 'صفحه پرداخت مدرن',
    color: 'from-blue-600 to-blue-400',
    items: [
      'طراحی مینیمال و زیبا',
      'گام به گام (اطلاعات → تخفیف → پرداخت)',
      'کاملاً فارسی و راست‌چین',
      'ریدایرکت مستقیم از دکمه خرید',
      'ثبت‌نام یک‌مرحله‌ای برای کاربران جدید',
    ],
  },
  {
    icon: '🏦',
    title: 'کارت به کارت ایرانی',
    color: 'from-purple-600 to-purple-400',
    items: [
      '۸+ تم بانکی مختلف ایرانی',
      'ملی، ملت، پاسارگاد، تجارت، کشاورزی و ....',
      'نمایش خودکار اطلاعات کارت',
      'تایمر countdown + آپلود رسید',
    ],
  },
  {
    icon: '⏰',
    title: 'کمپین و تخفیف زمان‌دار',
    color: 'from-orange-600 to-orange-400',
    items: [
      'تنظیم آسان در ویرایش محصول',
      'تایمر روی صفحه محصول و پرداخت',
      'قیمت خودکار تغییر می‌کند',
      'کد تخفیف در صفحه پرداخت',
      'پشتیبانی از تخفیف درصدی و مبلغی',
    ],
  },
  {
    icon: '📦',
    title: 'پشتیبانی از محصولات فیزیکی',
    color: 'from-green-600 to-green-400',
    items: [
      'فیلدهای آدرس دلخواه',
      'کد ملی (اختیاری یا اجباری)',
      'استان، شهر، کد پستی',
      'فیلدهای سفارشی نامحدود',
      'جمع‌آوری اطلاعات خاص (شغل، تجربه...)',
    ],
  },
  {
    icon: '📊',
    title: 'آمار و داشبورد هوشمند',
    color: 'from-cyan-600 to-cyan-400',
    items: [
      'نرخ تبدیل فروش',
      'درآمد امروز',
      'تعداد سفارشات کارت به کارت',
      'کمپین‌های فعال',
      'پنل مدیریت سفارشات کارت به کارت',
    ],
  },
  {
    icon: '🛡️',
    title: 'امنیت و سازگاری',
    color: 'from-red-600 to-red-400',
    items: [
      'کاملاً ریسپانسیو و موبایل‌فرست',
      'سازگار با ۹۵٪+ قالب‌های وردپرس',
      'امنیت بالا (بدون آسیب‌پذیری)',
      'آخرین نسخه ووکامرس',
      'صفحه موفقیت اختصاصی',
    ],
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16 section-reveal">
          <span className="inline-block bg-orange-500/10 text-orange-400 text-sm font-bold px-4 py-2 rounded-full border border-orange-500/20 mb-4">
            🔧 امکانات کامل
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            همه چیزهایی که نیاز دارید
            <br />
            <span className="text-gradient-blue">در یک افزونه</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            بیش از ۳۰ ویژگی حرفه‌ای برای فروش بیشتر، مدیریت آسان‌تر و مشتریان راضی‌تر
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureGroups.map((group, i) => (
            <div
              key={i}
              className="section-reveal card-hover glass-card rounded-2xl overflow-hidden group"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${group.color} p-4 flex items-center gap-3`}>
                <span className="text-3xl">{group.icon}</span>
                <h3 className="text-white font-black text-lg">{group.title}</h3>
              </div>
              {/* Items */}
              <div className="p-5 space-y-2.5">
                {group.items.map((item, j) => (
                  <div key={j} className="flex items-center gap-3 group/item">
                    <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-300 text-sm group-hover/item:text-white transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary badge */}
        <div className="mt-12 section-reveal">
          <div className="glass-card rounded-2xl p-6 border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-5xl">🎯</div>
              <div>
                <h4 className="text-white font-black text-xl">همه ویژگی‌ها در یک خرید</h4>
                <p className="text-gray-400 text-sm">بدون هیچ هزینه اضافه‌ای — مادام‌العمر</p>
              </div>
            </div>
            <a href="#pricing" className="btn-primary px-8 py-3 rounded-xl text-white font-bold whitespace-nowrap">
              مشاهده قیمت ←
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
