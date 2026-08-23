import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, TrendingUp, Clock, ChefHat, Star, Heart, ChefHat as HatIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import RecipeCard from '../components/RecipeCard';
import {
  getFeaturedRecipes,
  categories,
  recipes,
} from '../data/recipes';

export default function Home() {
  const featured = getFeaturedRecipes();
  const popular = [...recipes].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const quickRecipes = recipes
    .filter((r) => r.prepTime + r.cookTime <= 45)
    .sort((a, b) => a.prepTime + a.cookTime - (b.prepTime + b.cookTime))
    .slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative hero-gradient pt-8 pb-20 lg:pt-12 lg:pb-32">
        {/* Decorative blobs */}
        <div className="absolute top-10 right-10 w-72 h-72 bg-saffron-300/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-terra-500/15 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div className="text-center lg:text-right">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-50 border border-saffron-300/50 text-sm font-bold text-saffron-700 shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                أكثر من 50 وصفة من حول العالم
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-warm-900 leading-[1.1] text-balance"
              >
                أطباق شهية من{' '}
                <span className="relative inline-block">
                  <span className="gradient-text">مطبخ زهرة</span>
                  <svg
                    className="absolute -bottom-2 right-0 left-0 w-full"
                    viewBox="0 0 200 12"
                    fill="none"
                  >
                    <path
                      d="M2 9C40 4 80 4 100 6C120 8 160 4 198 9"
                      stroke="#c2410c"
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.4"
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-lg sm:text-xl text-warm-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 lg:mr-0"
              >
                من المقبلات إلى الحلويات، ومن المطبخ العربي إلى الآسيوي
                والأوروبي — اكتشفي وصفات سهلة، مكونات بسيطة، ونكهات تأخذك
                في رحلة حول العالم.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <Link
                  to="/recipes"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-br from-saffron-600 to-saffron-700 text-white font-bold shadow-lg shadow-saffron-700/30 hover:shadow-xl hover:shadow-saffron-700/40 hover:-translate-y-0.5 transition-all"
                >
                  استعرضي كل الوصفات
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/recipes?category=أطباق رئيسية"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-cream-50 border-2 border-warm-200 text-warm-800 font-bold hover:bg-cream-100 hover:border-saffron-400 transition-all"
                >
                  <HatIcon className="w-5 h-5" />
                  الأطباق الرئيسية
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0"
              >
                {[
                  { value: '50+', label: 'وصفة شهية' },
                  { value: '12', label: 'مطبخ عالمي' },
                  { value: '5', label: 'تصنيفات' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-cream-50/70 backdrop-blur-sm rounded-2xl p-4 border border-cream-300/40 text-center"
                  >
                    <div className="font-display text-3xl font-bold gradient-text">
                      {stat.value}
                    </div>
                    <div className="text-xs text-warm-600 mt-1 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero visual - floating cards */}
            <div className="relative h-[500px] lg:h-[600px] hidden lg:block">
              {/* Main featured image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full overflow-hidden shadow-2xl shadow-terra-600/30 ring-8 ring-cream-50"
              >
                <img
                  src="/images/kunafa.jpg"
                  alt="حلوى"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 right-8 bg-cream-50 rounded-2xl shadow-xl p-3 border border-cream-300/60 w-44"
              >
                <div className="flex items-center gap-2">
                  <img
                    src="/images/hummus.jpg"
                    alt=""
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm text-warm-800 truncate">
                      حمص بالطحينة
                    </div>
                    <div className="flex items-center gap-1 text-xs text-warm-500 mt-0.5">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>4.8</span>
                      <Clock className="w-3 h-3 mr-1" />
                      <span>45 د</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-12 right-4 bg-cream-50 rounded-2xl shadow-xl p-3 border border-cream-300/60 w-48"
              >
                <div className="flex items-center gap-2">
                  <img
                    src="/images/biryani.jpg"
                    alt=""
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm text-warm-800 truncate">
                      برياني هندي
                    </div>
                    <div className="flex items-center gap-1 text-xs text-warm-500 mt-0.5">
                      <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                      <span>الأكثر طلباً</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-32 left-4 bg-cream-50 rounded-2xl shadow-xl p-3 border border-cream-300/60 w-40"
              >
                <div className="flex items-center gap-2">
                  <img
                    src="/images/karak.jpg"
                    alt=""
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm text-warm-800 truncate">
                      شاي كرك
                    </div>
                    <div className="text-xs text-warm-500 mt-0.5">☕ خليجي</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-32 left-12 bg-cream-50 rounded-2xl shadow-xl p-3 border border-cream-300/60 w-44"
              >
                <div className="text-center">
                  <div className="text-3xl mb-1">🍽️</div>
                  <div className="text-xs font-bold text-saffron-700">+50 وصفة</div>
                  <div className="text-[10px] text-warm-500">في انتظارك</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-saffron-100 text-saffron-700 text-xs font-bold">
              تصنيفات الوصفات
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-warm-900">
              اختاري حسب رغبتك
            </h2>
            <p className="mt-3 text-warm-600 max-w-xl mx-auto">
              خمس فئات رئيسية تضم وصفات متنوعة من مقبلات وحلويات ومشروبات
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat, i) => {
              const count = recipes.filter((r) => r.category === cat.name).length;
              return (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <Link
                    to={`/recipes?category=${encodeURIComponent(cat.name)}`}
                    className="group block relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-cream-100 to-cream-50 border border-cream-300/50 hover:border-saffron-400/60 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-saffron-600/10"
                  >
                    <div
                      className={`absolute -top-6 -left-6 w-24 h-24 rounded-full bg-gradient-to-br ${cat.color} opacity-40 blur-2xl group-hover:scale-150 transition-transform duration-700`}
                    ></div>
                    <div className="relative">
                      <div className="text-5xl mb-3">{cat.icon}</div>
                      <h3 className="font-heading text-lg font-bold text-warm-800 group-hover:text-saffron-700 transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-sm text-warm-500 mt-1">
                        {count} {count === 1 ? 'وصفة' : 'وصفات'}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-20 spice-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-saffron-100 to-cream-200 text-saffron-700 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                مختارة لك
              </span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-warm-900">
                الوصفات المميزة
              </h2>
              <p className="mt-3 text-warm-600 max-w-xl">
                أطباق مختارة بعناية من المطبخ العربي والعالمي بطعم لا يُنسى
              </p>
            </div>
            <Link
              to="/recipes"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-cream-50 border-2 border-warm-200 text-warm-800 font-bold hover:bg-saffron-100 hover:border-saffron-400 transition-all"
            >
              عرض الكل
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((recipe, i) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Most Popular */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                <TrendingUp className="w-3.5 h-3.5" />
                الأكثر شعبية
              </span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-warm-900">
                الأطباق الأكثر طلباً
              </h2>
              <p className="mt-3 text-warm-600 max-w-xl">
                وصفات حصلت على أعلى التقييمات من محبي الطبخ
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popular.map((recipe, i) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick recipes */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-saffron-100 via-cream-100 to-cream-50"></div>
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(217, 119, 6, 0.1) 2px, transparent 3px)',
            backgroundSize: '40px 40px',
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream-50 text-saffron-700 text-xs font-bold border border-saffron-300/50">
              <Clock className="w-3.5 h-3.5" />
              وصفات سريعة
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-warm-900">
              في أقل من 45 دقيقة
            </h2>
            <p className="mt-3 text-warm-600 max-w-xl mx-auto">
              عندما تكونين في عجلة من أمرك، هذه الوصفات ستنقذك
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickRecipes.map((recipe, i) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-saffron-700 via-saffron-600 to-terra-700 p-10 sm:p-16 text-center">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30L30 0z' fill='none' stroke='%23fff' stroke-width='1'/%3E%3C/svg%3E\")",
              }}
            ></div>

            <div className="relative">
              <div className="text-6xl mb-4">👩‍🍳</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
                جاهزة لتبدئي رحلتك؟
              </h2>
              <p className="mt-4 text-cream-100 text-lg max-w-2xl mx-auto">
                اكتشفى جميع وصفاتنا المميزة وابدئي بتحضير أشهى الأطباق اليوم
              </p>
              <Link
                to="/recipes"
                className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-cream-50 text-saffron-700 font-bold hover:scale-105 hover:shadow-2xl transition-all"
              >
                تصفحي جميع الوصفات
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
