import { Link } from 'react-router-dom';
import { ChefHat, Heart, Mail, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-gradient-to-b from-cream-100 to-cream-200 border-t border-cream-300/50 overflow-hidden">
      {/* Decorative arabesque pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0 L40 80 M0 40 L80 40 M40 0 Q60 20 40 40 Q20 60 40 80 M40 0 Q20 20 40 40 Q60 60 40 80' stroke='%23c2410c' fill='none' stroke-width='1'/%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center shadow-lg">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-2xl font-bold text-warm-800">
                مطبخ زهرة
              </span>
            </div>
            <p className="text-warm-600 leading-relaxed text-sm">
              أكثر من خمسين وصفة من مطابخ العالم العربي والعالمي، نقدمها لك بخطوات
              واضحة ومكونات بسيطة لتطبخي أشهى الأطباق في مطبخك بكل سهولة.
            </p>
            <div className="flex gap-2">
              {['🍳', '🥘', '🍰', '☕', '🥗'].map((emoji, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-xl bg-cream-50 border border-cream-300/60 flex items-center justify-center text-xl hover:scale-110 transition-transform cursor-pointer"
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-warm-800 mb-4 text-lg">روابط سريعة</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-warm-600 hover:text-saffron-700 transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-saffron-500"></span>
                  الصفحة الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  to="/recipes"
                  className="text-warm-600 hover:text-saffron-700 transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-saffron-500"></span>
                  كل الوصفات
                </Link>
              </li>
              <li>
                <Link
                  to="/recipes?category=أطباق رئيسية"
                  className="text-warm-600 hover:text-saffron-700 transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-saffron-500"></span>
                  الأطباق الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  to="/recipes?category=حلويات"
                  className="text-warm-600 hover:text-saffron-700 transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-saffron-500"></span>
                  الحلويات
                </Link>
              </li>
              <li>
                <Link
                  to="/favorites"
                  className="text-warm-600 hover:text-saffron-700 transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-saffron-500"></span>
                  المفضلة
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Spice promise */}
          <div>
            <h4 className="font-bold text-warm-800 mb-4 text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-saffron-600" />
              وعدنا لك
            </h4>
            <div className="space-y-3 text-sm text-warm-600 leading-relaxed">
              <p className="flex items-start gap-2">
                <span className="text-saffron-600">✦</span>
                وصفات مجربة وفعّالة في كل مرة
              </p>
              <p className="flex items-start gap-2">
                <span className="text-saffron-600">✦</span>
                مكونات متوفرة في كل مطبخ
              </p>
              <p className="flex items-start gap-2">
                <span className="text-saffron-600">✦</span>
                خطوات واضحة ومرتّبة
              </p>
              <p className="flex items-start gap-2">
                <span className="text-saffron-600">✦</span>
                مناسب لجميع المستويات
              </p>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-saffron-100 to-cream-200 border border-saffron-300/40">
              <p className="text-xs text-warm-600 mb-1 flex items-center gap-2">
                <Mail className="w-3 h-3" />
                للتواصل والملاحظات
              </p>
              <a
                href="mailto:hello@matbakh-zahra.com"
                className="text-sm font-bold text-saffron-700 hover:text-saffron-800 transition-colors"
              >
                hello@matbakh-zahra.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-cream-300/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-warm-500 text-sm">
            © 2026 مطبخ زهرة — جميع الحقوق محفوظة
          </p>
          <p className="text-warm-500 text-sm flex items-center gap-1.5">
            صُنع بكل <Heart className="w-3.5 h-3.5 text-saffron-600 fill-saffron-600" /> في المطبخ العربي
          </p>
        </div>
      </div>
    </footer>
  );
}
