import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-card shadow-2xl py-3' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center text-white font-black text-lg shadow-lg">
            ⚡
          </div>
          <div>
            <span className="font-black text-lg text-white">پرداخت سریع</span>
            <span className="text-xs text-blue-400 block -mt-1">سه‌سوته</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'امکانات', id: 'features' },
            { label: 'مزایا', id: 'benefits' },
            { label: 'نحوه کار', id: 'how-it-works' },
            { label: 'نظرات', id: 'testimonials' },
            { label: 'قیمت', id: 'pricing' },
            { label: 'سوالات', id: 'faq' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-gray-300 hover:text-white text-sm font-medium transition-colors hover:text-blue-400"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo('pricing')}
            className="btn-primary hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm"
          >
            <span>خرید افزونه</span>
            <span>🛒</span>
          </button>
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-card mt-2 mx-4 rounded-2xl p-4">
          <div className="flex flex-col gap-3">
            {[
              { label: 'امکانات', id: 'features' },
              { label: 'مزایا', id: 'benefits' },
              { label: 'نحوه کار', id: 'how-it-works' },
              { label: 'نظرات', id: 'testimonials' },
              { label: 'قیمت', id: 'pricing' },
              { label: 'سوالات متداول', id: 'faq' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-gray-300 hover:text-white text-sm font-medium text-right py-2 border-b border-white/10 last:border-0 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('pricing')}
              className="btn-primary mt-2 py-3 rounded-xl text-white font-bold text-sm w-full"
            >
              خرید افزونه 🛒
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
