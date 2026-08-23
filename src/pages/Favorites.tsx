import { Link } from 'react-router-dom';
import { Heart, Trash2, ChefHat } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import { recipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';

export default function Favorites() {
  const { favorites, clearFavorites, count } = useFavorites();
  const favoriteRecipes = recipes.filter((r) => favorites.includes(r.slug));

  if (count === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md mx-auto text-center">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-rose-200/50 blur-2xl rounded-full"></div>
            <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-rose-100 to-pink-200 flex items-center justify-center">
              <Heart className="w-14 h-14 text-rose-400" />
            </div>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-900 mb-3">
            لا توجد وصفات مفضلة بعد
          </h1>
          <p className="text-warm-600 mb-8 leading-relaxed">
            ابدئي بإضافة وصفاتك المفضلة من خلال النقر على أيقونة القلب
            <br />
            وستجدينها هنا في انتظارك
          </p>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-br from-saffron-600 to-saffron-700 text-white font-bold shadow-lg shadow-saffron-700/30 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            <ChefHat className="w-5 h-5" />
            تصفحي الوصفات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
              <Heart className="w-3.5 h-3.5 fill-current" />
              مفضّلتك
            </div>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-warm-900">
              وصفاتك المفضلة
            </h1>
            <p className="mt-3 text-warm-600">
              لديك{' '}
              <span className="font-bold text-saffron-700">{count}</span>{' '}
              {count === 1 ? 'وصفة محفوظة' : 'وصفات محفوظة'} في مفضلتك
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <p className="text-warm-600">
            <span className="font-bold text-warm-800">{favoriteRecipes.length}</span>{' '}
            وصفة
          </p>
          <button
            onClick={() => {
              if (confirm('هل أنت متأكدة من رغبتك في حذف كل المفضلة؟')) {
                clearFavorites();
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cream-50 border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold text-sm transition-all"
          >
            <Trash2 className="w-4 h-4" />
            حذف الكل
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteRecipes.map((recipe, i) => (
            <RecipeCard key={recipe.id} recipe={recipe} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
