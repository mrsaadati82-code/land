import { useState } from 'react';

const faqs = [
  {
    q: 'آیا با تمام قالب‌های وردپرس کار می‌کنه؟',
    a: 'بله! افزونه پرداخت سریع با بیش از ۹۵٪ قالب‌های وردپرسی تست و سازگار شده. از جمله Astra، GeneratePress، Flatsome، Divi، Elementor و دیگران. اگه قالب شما در ۵٪ باقیمانده بود، تیم ما رایگان سازگارش می‌کنه.',
    icon: '🎨',
  },
  {
    q: 'برای محصولات فیزیکی هم مناسبه؟',
    a: 'کاملاً! می‌تونید فیلدهای آدرس دلخواه رو فعال کنید. استان، شهر، کد پستی، کد ملی (اختیاری یا اجباری) و هر فیلد سفارشی دیگه‌ای که نیاز دارید. همه اطلاعات تو پنل مدیریت فارسی نمایش داده می‌شن.',
    icon: '📦',
  },
  {
    q: 'اگه کاربر رسید کارت به کارت آپلود کنه چی؟',
    a: 'در پنل مدیریت اختصاصی افزونه براتون لیست می‌شه. با یک کلیک می‌تونید تأیید یا رد کنید. بعد از تأیید، دسترسی کاربر به محصول بلافاصله فعال می‌شه. می‌تونید پیام‌های سفارشی هم برای تأیید/رد تنظیم کنید.',
    icon: '💳',
  },
  {
    q: 'آیا نیاز به دانش برنامه‌نویسی دارم؟',
    a: 'خیر! همه چیز با چند کلیک ساده تنظیم می‌شه. پنل تنظیمات کاملاً فارسی و کاربرپسند طراحی شده. علاوه بر این، تیم ما همراه و پساخگوی سوالات شماست.',
    icon: '💻',
  },
  {
    q: 'آیا آپدیت‌های بعدی هم رایگانه؟',
    a: 'بله! با یه بار خرید، تمام آپدیت‌های آینده رو مادام‌العمر رایگان دریافت می‌کنید. ما دائماً امکانات جدید اضافه می‌کنیم و شما بدون هیچ هزینه اضافه‌ای ازشون بهره‌مند می‌شید.',
    icon: '🔄',
  },
  {
    q: 'پشتیبانی چطور انجام می‌شه؟',
    a: 'پشتیبانی اولویت‌دار از طریق تیکت پشتیبانی. معمولاً ظرف ۲-۴ ساعت پاسخ می‌گیرید. برای مشکلات فنی، تیم ما مستقیماً روی سایت شما مشکل رو برطرف می‌کنه.',
    icon: '💬',
  },
  {
    q: 'آیا ووکامرس باید نصب باشه؟',
    a: 'بله، افزونه پرداخت سریع به عنوان مکمل ووکامرس کار می‌کنه و نیاز به نصب ووکامرس دارید. اما جایگزین کامل صفحه checkout ووکامرس می‌شه و تجربه خرید رو به کلی متحول می‌کنه.',
    icon: '🔧',
  },
  {
    q: 'اگه راضی نبودم می‌تونم برگشت بدم؟',
    a: 'قطعاً! ما ضمانت بازگشت پول 6 ماهه داریم. اگه به هر دلیلی راضی نبودید، کل مبلغ رو بدون هیچ سوالی برمی‌گردونیم. این تعهد ماست به کیفیت محصول.',
    icon: '🛡️',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 section-reveal">
          <span className="inline-block bg-blue-500/10 text-blue-400 text-sm font-bold px-4 py-2 rounded-full border border-blue-500/20 mb-4">
            ❓ سوالات متداول
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            هر سوالی دارید،
            <span className="text-gradient-blue"> اینجا جواب می‌گیرید</span>
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-3 section-reveal">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`glass-card rounded-2xl overflow-hidden border transition-all duration-300 ${
                openIndex === i ? 'border-blue-500/40' : 'border-white/5 hover:border-white/15'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-right"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl flex-shrink-0">{faq.icon}</span>
                  <span className={`font-bold text-sm sm:text-base transition-colors ${openIndex === i ? 'text-blue-300' : 'text-white'}`}>
                    {faq.q}
                  </span>
                </div>
                <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${
                  openIndex === i ? 'bg-blue-500 rotate-180' : 'bg-white/10'
                }`}>
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {openIndex === i && (
                <div className="px-5 pb-5 slide-up">
                  <div className="border-t border-white/5 pt-4">
                    <p className="text-gray-300 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-10 section-reveal text-center">
          <div className="glass-card rounded-2xl p-6 border border-white/5">
            <p className="text-white font-bold text-lg mb-2">هنوز سوال دارید؟</p>
            <p className="text-gray-400 text-sm mb-4">تیم پشتیبانی ما در پرسش و پاسخ ها آماده پاسخگویی است</p>
            <a
              href="#"
              className="inline-flex items-center gap-2 btn-primary px-6 py-3 rounded-xl text-white font-bold text-sm"
            >
              <span>💬</span>
              <span>صفحه ی پرسش و پاسخ ها</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
