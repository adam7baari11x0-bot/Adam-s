import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  Clock,
  Users,
  ChefHat,
  ArrowRight,
  Star,
  Check,
  Share2,
  Printer,
  Flame,
} from 'lucide-react';
import { useState } from 'react';
import { getRecipeBySlug, getRelatedRecipes, recipes } from '../data/recipes';
import { useFavorites } from '../contexts/FavoritesContext';
import RecipeCard from '../components/RecipeCard';
import NotFound from './NotFound';

export default function RecipeDetail() {
  const { slug } = useParams<{ slug: string }>();
  const recipe = slug ? getRecipeBySlug(slug) : undefined;
  const { isFavorite, toggleFavorite } = useFavorites();
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set());
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);

  if (!recipe) return <NotFound />;

  const fav = isFavorite(recipe.slug);
  const related = getRelatedRecipes(recipe.slug, 4);
  const totalTime = recipe.prepTime + recipe.cookTime;

  const toggleStep = (i: number) => {
    const next = new Set(checkedSteps);
    next.has(i) ? next.delete(i) : next.add(i);
    setCheckedSteps(next);
  };

  const toggleIngredient = (i: number) => {
    const next = new Set(checkedIngredients);
    next.has(i) ? next.delete(i) : next.add(i);
    setCheckedIngredients(next);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Find prev/next
  const currentIndex = recipes.findIndex((r) => r.slug === slug);
  const prev = currentIndex > 0 ? recipes[currentIndex - 1] : recipes[recipes.length - 1];
  const next = currentIndex < recipes.length - 1 ? recipes[currentIndex + 1] : recipes[0];

  const difficultyColor = {
    سهل: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    متوسط: 'bg-amber-100 text-amber-700 border-amber-200',
    صعب: 'bg-rose-100 text-rose-700 border-rose-200',
  }[recipe.difficulty];

  return (
    <div className="bg-cream-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-cream-100 to-cream-50 pt-6 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-warm-500 mb-6 flex-wrap">
            <Link to="/" className="hover:text-saffron-700 transition-colors">
              الرئيسية
            </Link>
            <span>/</span>
            <Link to="/recipes" className="hover:text-saffron-700 transition-colors">
              الوصفات
            </Link>
            <span>/</span>
            <Link
              to={`/recipes?category=${encodeURIComponent(recipe.category)}`}
              className="hover:text-saffron-700 transition-colors"
            >
              {recipe.category}
            </Link>
            <span>/</span>
            <span className="text-warm-800 font-bold">{recipe.title}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <div className="relative">
              <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-terra-700/20 ring-1 ring-cream-300/60">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 flex flex-col gap-2">
                <span className="px-4 py-2 rounded-full bg-cream-50 shadow-lg text-sm font-bold text-warm-700 border border-cream-300/60">
                  {recipe.category}
                </span>
                <span className="px-4 py-2 rounded-full bg-saffron-600 shadow-lg text-sm font-bold text-white">
                  {recipe.cuisine}
                </span>
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border ${difficultyColor}`}
                >
                  {recipe.difficulty}
                </span>
                <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="font-bold text-sm">{recipe.rating}</span>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold text-warm-900 leading-tight text-balance">
                {recipe.title}
              </h1>

              <p className="mt-4 text-lg text-warm-600 leading-relaxed">
                {recipe.description}
              </p>

              {/* Quick stats */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-cream-50 rounded-2xl p-4 border border-cream-300/50">
                  <Clock className="w-5 h-5 text-saffron-600 mb-1.5" />
                  <div className="text-xs text-warm-500">الوقت الكلي</div>
                  <div className="font-bold text-warm-800">
                    {totalTime} <span className="text-xs">د</span>
                  </div>
                </div>
                <div className="bg-cream-50 rounded-2xl p-4 border border-cream-300/50">
                  <Users className="w-5 h-5 text-saffron-600 mb-1.5" />
                  <div className="text-xs text-warm-500">عدد الحصص</div>
                  <div className="font-bold text-warm-800">
                    {recipe.servings} <span className="text-xs">أشخاص</span>
                  </div>
                </div>
                <div className="bg-cream-50 rounded-2xl p-4 border border-cream-300/50">
                  <ChefHat className="w-5 h-5 text-saffron-600 mb-1.5" />
                  <div className="text-xs text-warm-500">المكونات</div>
                  <div className="font-bold text-warm-800">
                    {recipe.ingredients.length} <span className="text-xs">عنصر</span>
                  </div>
                </div>
                <div className="bg-cream-50 rounded-2xl p-4 border border-cream-300/50">
                  <Flame className="w-5 h-5 text-saffron-600 mb-1.5" />
                  <div className="text-xs text-warm-500">خطوات</div>
                  <div className="font-bold text-warm-800">
                    {recipe.steps.length} <span className="text-xs">خطوة</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3 flex-wrap">
                <button
                  onClick={() => toggleFavorite(recipe.slug)}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
                    fav
                      ? 'bg-saffron-600 text-white shadow-lg shadow-saffron-600/30'
                      : 'bg-cream-50 border-2 border-warm-200 text-warm-800 hover:border-saffron-400'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${fav ? 'fill-current' : ''}`} />
                  {fav ? 'في المفضلة' : 'أضيفي للمفضلة'}
                </button>
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-cream-50 border-2 border-warm-200 text-warm-800 font-bold hover:border-saffron-400 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5 text-emerald-600" />
                      تم النسخ!
                    </>
                  ) : (
                    <>
                      <Share2 className="w-5 h-5" />
                      مشاركة
                    </>
                  )}
                </button>
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-cream-50 border-2 border-warm-200 text-warm-800 font-bold hover:border-saffron-400 transition-all print:hidden"
                  aria-label="طباعة"
                >
                  <Printer className="w-5 h-5" />
                </button>
              </div>

              {/* Tags */}
              {recipe.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {recipe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-cream-200 text-warm-700 text-xs font-medium border border-cream-300/60"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recipe body */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10">
            {/* Ingredients */}
            <div className="lg:sticky lg:top-28 self-start">
              <div className="bg-gradient-to-br from-cream-50 to-cream-100 rounded-3xl p-6 border border-cream-300/60 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center shadow-md">
                    <ChefHat className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-warm-900">
                    المكونات
                  </h2>
                </div>

                <div className="space-y-2">
                  {recipe.ingredients.map((ing, i) => {
                    const checked = checkedIngredients.has(i);
                    return (
                      <label
                        key={i}
                        className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                          checked
                            ? 'bg-saffron-100 border-saffron-300'
                            : 'bg-cream-50 hover:bg-cream-200 border-transparent'
                        } border-2`}
                      >
                        <div
                          className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                            checked
                              ? 'bg-saffron-600 border-saffron-600'
                              : 'border-warm-300 bg-cream-50'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleIngredient(i)}
                          className="sr-only"
                        />
                        <span
                          className={`text-sm font-medium leading-relaxed ${
                            checked
                              ? 'line-through text-warm-500'
                              : 'text-warm-800'
                          }`}
                        >
                          {ing}
                        </span>
                      </label>
                    );
                  })}
                </div>

                <div className="mt-5 pt-5 border-t border-cream-300/60 text-xs text-warm-500 text-center">
                  💡 اضغطي على المكون لإضافته إلى قائمة المشتريات
                </div>
              </div>
            </div>

            {/* Steps */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terra-600 to-terra-800 flex items-center justify-center shadow-md">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <h2 className="font-display text-2xl font-bold text-warm-900">
                  خطوات التحضير
                </h2>
              </div>

              <div className="space-y-4">
                {recipe.steps.map((step, i) => {
                  const checked = checkedSteps.has(i);
                  return (
                    <div
                      key={i}
                      onClick={() => toggleStep(i)}
                      className={`group relative flex gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                        checked
                          ? 'bg-saffron-50 border-saffron-300'
                          : 'bg-cream-50 border-cream-300/60 hover:border-saffron-400 hover:shadow-md'
                      }`}
                    >
                      {/* Step number */}
                      <div
                        className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg transition-all ${
                          checked
                            ? 'bg-saffron-600 text-white'
                            : 'bg-gradient-to-br from-saffron-100 to-saffron-200 text-saffron-700'
                        }`}
                      >
                        {checked ? <Check className="w-5 h-5" /> : i + 1}
                      </div>

                      {/* Step text */}
                      <p
                        className={`text-base leading-relaxed pt-1.5 ${
                          checked
                            ? 'line-through text-warm-500'
                            : 'text-warm-800'
                        }`}
                      >
                        {step}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                <div className="text-2xl">🎉</div>
                <div>
                  <p className="font-bold text-emerald-900">
                    أحسنتِ! الوصفة جاهزة
                  </p>
                  <p className="text-sm text-emerald-700 mt-0.5">
                    قدّميها لعائلتك واستمتعي بالطعم الشهي
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next */}
      <section className="py-8 border-t border-cream-300/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              to={`/recipe/${prev.slug}`}
              className="group flex items-center gap-3 p-4 rounded-2xl bg-cream-50 border border-cream-300/60 hover:border-saffron-400 transition-all"
            >
              <ArrowRight className="w-5 h-5 text-warm-500 group-hover:text-saffron-700 group-hover:translate-x-1 transition-all" />
              <div className="flex-1 min-w-0">
                <div className="text-xs text-warm-500 mb-0.5">السابقة</div>
                <div className="font-bold text-warm-800 truncate group-hover:text-saffron-700">
                  {prev.title}
                </div>
              </div>
              <img
                src={prev.image}
                alt=""
                className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
              />
            </Link>
            <Link
              to={`/recipe/${next.slug}`}
              className="group flex items-center gap-3 p-4 rounded-2xl bg-cream-50 border border-cream-300/60 hover:border-saffron-400 transition-all"
            >
              <img
                src={next.image}
                alt=""
                className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs text-warm-500 mb-0.5">التالية</div>
                <div className="font-bold text-warm-800 truncate group-hover:text-saffron-700">
                  {next.title}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-warm-500 group-hover:text-saffron-700 group-hover:-translate-x-1 transition-all rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 spice-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-warm-900">
                وصفات قد تعجبك أيضاً
              </h2>
              <p className="mt-2 text-warm-600">من نفس الفئة والمطبخ</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((r, i) => (
                <RecipeCard key={r.id} recipe={r} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
