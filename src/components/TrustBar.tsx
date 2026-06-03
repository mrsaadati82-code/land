export default function TrustBar() {
  const stats = [
    { value: '۱۸۰+', label: 'فروشنده فعال', icon: '👥' },
    { value: '۴۲٪', label: 'افزایش فروش', icon: '📈' },
    { value: '۷۰٪', label: 'کاهش ترک سبد', icon: '🛒' },
    { value: '۹۸٪', label: 'رضایت کاربران', icon: '⭐' },
    { value: '۲۴/۷', label: 'پشتیبانی فعال', icon: '💬' },
  ];

  const logos = ['🏪 دیجی‌مارکت', '🎓 آموزشگاه‌ها', '💄 فروشگاه آنلاین', '📱 اپ ایرانی', '🏋️ فیتنس کلاب', '📚 ناشر دیجیتال'];

  return (
    <>
      {/* Stats Bar */}
      <div className="relative border-y border-white/10 bg-white/3 backdrop-blur-sm py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl mb-1">{stat.icon}</div>
                <div className="text-3xl font-black text-gradient-blue">{stat.value}</div>
                <div className="text-gray-400 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust ticker */}
      <div className="bg-black/30 border-b border-white/5 py-3 overflow-hidden">
        <div className="ticker-wrapper">
          <div className="ticker-content">
            {[...logos, ...logos].map((logo, i) => (
              <span key={i} className="inline-flex items-center gap-2 mx-8 text-gray-400 text-sm font-medium">
                <span className="text-gray-300">{logo}</span>
                <span className="text-blue-500/40">|</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
