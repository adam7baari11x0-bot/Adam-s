import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useFavorites } from '../contexts/FavoritesContext';

export default function Navbar() {
  const { count } = useFavorites();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: 'الرئيسية' },
    { to: '/recipes', label: 'كل الوصفات' },
    { to: '/favorites', label: 'المفضلة' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/85 backdrop-blur-xl shadow-[0_2px_24px_-8px_rgba(124,45,18,0.15)] border-b border-cream-300/60'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center shadow-lg shadow-saffron-600/30 group-hover:scale-105 transition-transform">
              <span className="text-2xl">🍲</span>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-terra-500 rounded-full ring-2 ring-cream-50"></div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-bold text-warm-800">
                مطبخ زهرة
              </span>
              <span className="text-xs text-warm-500 font-medium mt-0.5">
                وصفات من كل العالم
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                    isActive
                      ? 'text-saffron-700 bg-saffron-100'
                      : 'text-warm-700 hover:text-saffron-700 hover:bg-saffron-100/50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/recipes"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-warm-800/5 hover:bg-warm-800/10 text-warm-700 transition-all text-sm font-medium"
            >
              <Search className="w-4 h-4" />
              <span>ابحث...</span>
            </Link>

            <Link
              to="/favorites"
              className="relative p-2.5 rounded-full bg-warm-800/5 hover:bg-saffron-100 text-warm-700 hover:text-saffron-700 transition-all"
              aria-label="المفضلة"
            >
              <Heart className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-1 -left-1 min-w-[20px] h-5 px-1.5 bg-gradient-to-br from-saffron-500 to-saffron-700 text-white text-xs font-bold rounded-full flex items-center justify-center ring-2 ring-cream-50">
                  {count}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2.5 rounded-full bg-warm-800/5 hover:bg-warm-800/10 text-warm-700 transition-all"
              aria-label="القائمة"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-1 bg-cream-50 rounded-2xl p-2 border border-cream-300/60">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-base font-bold transition-all ${
                      isActive
                        ? 'text-saffron-700 bg-saffron-100'
                        : 'text-warm-700 hover:bg-cream-200'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
