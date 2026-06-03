import { useState } from 'react';

type TabKey = 'checkout' | 'card' | 'dashboard' | 'campaign';

interface Tab {
  key: TabKey;
  label: string;
  icon: string;
}

const tabs: Tab[] = [
  { key: 'checkout', label: 'صفحه پرداخت', icon: '💎' },
  { key: 'card', label: 'کارت به کارت', icon: '💳' },
  { key: 'dashboard', label: 'داشبورد', icon: '📊' },
  { key: 'campaign', label: 'کمپین تخفیف', icon: '⏰' },
];

function CheckoutDemo() {
  return (
    <div className="glass-card rounded-2xl p-5 max-w-sm mx-auto border border-blue-500/20">
      <div className="flex items-center justify-between mb-4">
        <span className="text-white font-bold text-sm">⚡ پرداخت سریع</span>
        <div className="flex gap-1">
          {[1,2,3].map(i => <div key={i} className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-blue-400' : 'bg-white/20'}`} />)}
        </div>
      </div>
      <div className="bg-white/5 rounded-xl p-3 mb-4 flex gap-3 items-center">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-lg">🎓</div>
        <div className="flex-1">
          <p className="text-white text-xs font-bold">دوره آموزش دیجیتال مارکتینگ</p>
          <p className="text-green-400 text-sm font-black mt-0.5">۹۸۰,۰۰۰ تومان</p>
        </div>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-gray-400 text-xs mb-1 block">نام و نام خانوادگی</label>
          <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-gray-300 text-sm">امیر حسین سعادتی</div>
        </div>
        <div>
          <label className="text-gray-400 text-xs mb-1 block">شماره موبایل</label>
          <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-gray-300 text-sm">۰۹۱۲۳۴۵۶۷۸۹</div>
        </div>
        <div>
          <label className="text-gray-400 text-xs mb-1 block">کد تخفیف (اختیاری)</label>
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl px-3 py-2.5 flex justify-between items-center">
            <span className="text-orange-400 text-sm font-bold">FAST30</span>
            <span className="text-green-400 text-xs">✓ ۳۰٪ اعمال شد</span>
          </div>
        </div>
        <button className="btn-primary w-full py-3 rounded-xl text-white font-bold text-sm">
          پرداخت ۶۸۶,۰۰۰ تومان ←
        </button>
      </div>
    </div>
  );
}

function CardDemo() {
  return (
    <div className="glass-card rounded-2xl p-5 max-w-sm mx-auto border border-purple-500/20">
      <h3 className="text-white font-bold text-sm mb-4 text-center">💳 کارت به کارت - بانک ملت</h3>
      <div className="bank-card p-5 mb-4 relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <span className="text-white/70 text-xs font-bold">بانک ملت</span>
          <div className="w-10 h-6 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-sm opacity-80" />
        </div>
        <p className="text-white font-mono text-base tracking-widest mb-4">۶۱۰۴ •••• •••• ۷۸۴۳</p>
        <div className="flex justify-between">
          <div>
            <p className="text-white/50 text-xs">صاحب حساب</p>
            <p className="text-white text-sm font-bold">احمد محمدی</p>
          </div>
          <div className="text-right">
            <p className="text-white/50 text-xs">مبلغ واریز</p>
            <p className="text-white text-sm font-black text-green-300">۶۸۶,۰۰۰ ت</p>
          </div>
        </div>
      </div>
      {/* Timer */}
      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-red-400 text-xs font-bold">⏱️ زمان باقیمانده</span>
          <span className="text-red-400 text-sm font-black">۱۴:۳۷</span>
        </div>
        <div className="w-full h-1.5 bg-red-900/50 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-l from-red-500 to-orange-500 rounded-full" style={{ width: '48%' }} />
        </div>
      </div>
      {/* Upload */}
      <div className="border-2 border-dashed border-white/20 rounded-xl p-4 text-center cursor-pointer hover:border-blue-400/50 transition-colors">
        <div className="text-2xl mb-1">📎</div>
        <p className="text-gray-400 text-xs">آپلود رسید پرداخت</p>
        <p className="text-gray-500 text-xs mt-1">JPG, PNG یا PDF</p>
      </div>
    </div>
  );
}

function DashboardDemo() {
  return (
    <div className="glass-card rounded-2xl p-5 max-w-lg mx-auto border border-cyan-500/20">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-bold text-sm">📊 داشبورد مدیریت</h3>
        <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-lg">● آنلاین</span>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: 'درآمد امروز', value: '۴.۲ م', icon: '💰', color: 'text-green-400' },
          { label: 'سفارشات', value: '۱۷', icon: '📦', color: 'text-blue-400' },
          { label: 'نرخ تبدیل', value: '۶۸٪', icon: '📈', color: 'text-orange-400' },
          { label: 'کارت به کارت', value: '۵', icon: '💳', color: 'text-purple-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-white/5 rounded-xl p-3 text-center">
            <div className="text-xl mb-1">{stat.icon}</div>
            <div className={`font-black text-sm ${stat.color}`}>{stat.value}</div>
            <div className="text-gray-500 text-xs mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>
      {/* Orders */}
      <div className="space-y-2">
        <p className="text-gray-400 text-xs mb-2 font-bold">آخرین سفارشات کارت به کارت:</p>
        {[
          { name: 'مریم احمدی', amount: '۱,۲۰۰,۰۰۰', status: 'pending', product: 'دوره سئو' },
          { name: 'رضا کریمی', amount: '۴۵۰,۰۰۰', status: 'approved', product: 'قالب طراحی' },
          { name: 'نگار محمدی', amount: '۹۸۰,۰۰۰', status: 'pending', product: 'دوره مارکتینگ' },
        ].map((order, i) => (
          <div key={i} className="flex items-center justify-between bg-white/5 rounded-xl px-3 py-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
                {order.name[0]}
              </div>
              <div>
                <p className="text-white text-xs font-bold">{order.name}</p>
                <p className="text-gray-400 text-xs">{order.product}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white text-xs font-bold">{order.amount} ت</p>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                order.status === 'approved' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {order.status === 'approved' ? '✓ تأیید شد' : '⏳ در انتظار'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CampaignDemo() {
  const [timeLeft] = useState({ h: 11, m: 34, s: 22 });
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="glass-card rounded-2xl p-5 max-w-sm mx-auto border border-orange-500/20">
      <div className="text-center mb-5">
        <span className="inline-block bg-red-500/20 text-red-400 text-xs font-bold px-3 py-1.5 rounded-full border border-red-500/20 animate-pulse mb-3">
          🔥 فروش ویژه محدود
        </span>
        <h3 className="text-white font-black text-base">دوره آموزش افیلیت مارکتینگ</h3>
      </div>
      {/* Countdown */}
      <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl p-4 mb-4">
        <p className="text-gray-400 text-xs text-center mb-3">⏰ این پیشنهاد در</p>
        <div className="flex justify-center gap-3">
          {[
            { val: pad(timeLeft.h), label: 'ساعت' },
            { val: pad(timeLeft.m), label: 'دقیقه' },
            { val: pad(timeLeft.s), label: 'ثانیه' },
          ].map((t, i) => (
            <div key={i} className="text-center">
              <div className="bg-orange-500 text-white font-black text-2xl px-3 py-2 rounded-xl min-w-[3rem] text-center shadow-lg">
                {t.val}
              </div>
              <p className="text-orange-400 text-xs mt-1">{t.label}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-xs text-center mt-3">تمام می‌شه!</p>
      </div>
      {/* Pricing */}
      <div className="flex items-center justify-between bg-white/5 rounded-xl p-4 mb-4">
        <div>
          <p className="text-gray-400 text-xs line-through">۲,۵۰۰,۰۰۰ تومان</p>
          <p className="text-white font-black text-xl">۱,۴۹۰,۰۰۰ تومان</p>
          <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full">۴۰٪ تخفیف ویژه</span>
        </div>
        <div className="text-4xl">🎁</div>
      </div>
      <button className="btn-primary w-full py-3 rounded-xl text-white font-bold text-sm">
        استفاده از تخفیف ←
      </button>
    </div>
  );
}

export default function DemoSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('checkout');

  const renderContent = () => {
    switch (activeTab) {
      case 'checkout': return <CheckoutDemo />;
      case 'card': return <CardDemo />;
      case 'dashboard': return <DashboardDemo />;
      case 'campaign': return <CampaignDemo />;
      default: return <CheckoutDemo />;
    }
  };

  return (
    <section id="demo" className="py-24 bg-black/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 section-reveal">
          <span className="inline-block bg-purple-500/10 text-purple-400 text-sm font-bold px-4 py-2 rounded-full border border-purple-500/20 mb-4">
            👁️ دمو زنده
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            خودتون ببینید
            <span className="text-gradient-blue"> چطور کار می‌کنه</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            هر تب رو کلیک کنید و رابط کاربری واقعی افزونه رو ببینید
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 section-reveal">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                activeTab === tab.key
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                  : 'glass-card text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="section-reveal">
          {renderContent()}
        </div>
      </div>
    </section>
  );
}
