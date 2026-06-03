export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center text-white font-black text-lg shadow-lg">
                ⚡
              </div>
              <div>
                <span className="font-black text-lg text-white">پرداخت سریع</span>
                <span className="text-xs text-blue-400 block -mt-1">سه‌سوته</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              افزونه وردپرس برای فروش سریع‌تر، مشتری راضی‌تر و مدیریت آسان‌تر.
            </p>
            <div className="flex gap-3">
              {['💬', '📷', '🐦', '▶'].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 glass-card rounded-lg flex items-center justify-center text-sm hover:bg-white/10 transition-colors">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">پیوندها</h4>
            <ul className="space-y-2">
              {['امکانات', 'مزایا', 'نحوه کار', 'قیمت‌گذاری', 'سوالات متداول', 'دمو زنده'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 text-sm hover:text-blue-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">پشتیبانی</h4>
            <ul className="space-y-2">
              {['تماس با ما', 'راهنمای نصب', 'مستندات', 'تلگرام پشتیبانی', 'درخواست ویژگی'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 text-sm hover:text-blue-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">آخرین اخبار</h4>
            <p className="text-gray-400 text-xs mb-3">برای دریافت آپدیت‌ها و تخفیف‌های ویژه عضو شوید:</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="ایمیل شما"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-xs placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
              />
              <button className="btn-primary px-3 py-2 rounded-xl text-white text-xs font-bold whitespace-nowrap">
                عضویت
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © ۱۴۰۳ افزونه پرداخت سریع. تمام حقوق محفوظ است.
          </p>
          <div className="flex items-center gap-4 text-gray-500 text-xs">
            <a href="#" className="hover:text-gray-300 transition-colors">قوانین و مقررات</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-300 transition-colors">حریم خصوصی</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-300 transition-colors">درباره ما</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
