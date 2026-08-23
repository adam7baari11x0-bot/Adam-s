import { Link } from 'react-router-dom';
import { Heart, Clock, Users, ChefHat, Star } from 'lucide-react';
import type { Recipe } from '../types';
import { useFavorites } from '../contexts/FavoritesContext';

interface RecipeCardProps {
  recipe: Recipe;
  index?: number;
}

const difficultyColors: Record<string, string> = {
  سهل: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  متوسط: 'bg-amber-100 text-amber-700 border-amber-200',
  صعب: 'bg-rose-100 text-rose-700 border-rose-200',
};

export default function RecipeCard({ recipe, index = 0 }: RecipeCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(recipe.slug);

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(recipe.slug);
  };

  return (
    <Link
      to={`/recipe/${recipe.slug}`}
      className="group relative block animate-fade-in-up"
      style={{ animationDelay: `${Math.min(index, 12) * 0.05}s` }}
    >
      <article className="relative h-full bg-cream-50 rounded-3xl overflow-hidden border border-cream-300/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-saffron-700/10 hover:border-saffron-400/40">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
          <img
            src={recipe.image}
            alt={recipe.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-warm-900/60 via-warm-900/0 to-warm-900/0"></div>

          {/* Favorite button */}
          <button
            onClick={handleFav}
            className={`absolute top-3 left-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-300 z-10 ${
              fav
                ? 'bg-saffron-600 text-white scale-110'
                : 'bg-cream-50/80 text-warm-700 hover:bg-saffron-100 hover:text-saffron-700'
            }`}
            aria-label={fav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          >
            <Heart
              className={`w-4 h-4 transition-transform ${fav ? 'fill-current' : ''}`}
            />
          </button>

          {/* Category badge */}
          <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-cream-50/95 backdrop-blur-md text-xs font-bold text-warm-700">
            {recipe.category}
          </div>

          {/* Bottom info on image */}
          <div className="absolute bottom-3 right-3 left-3 flex items-end justify-between">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cream-50/90 backdrop-blur-md text-xs font-bold text-warm-700">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              {recipe.rating.toFixed(1)}
            </div>
            <div
              className={`px-2.5 py-1 rounded-full text-xs font-bold border ${difficultyColors[recipe.difficulty]}`}
            >
              {recipe.difficulty}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium text-saffron-700">
            <span className="px-2 py-0.5 rounded-md bg-saffron-100">
              {recipe.cuisine}
            </span>
          </div>

          <h3 className="font-heading font-bold text-lg text-warm-800 leading-snug line-clamp-2 group-hover:text-saffron-700 transition-colors min-h-[3.5rem]">
            {recipe.title}
          </h3>

          <p className="text-sm text-warm-600 line-clamp-2 leading-relaxed min-h-[2.5rem]">
            {recipe.description}
          </p>

          {/* Quick info */}
          <div className="flex items-center justify-between pt-3 border-t border-cream-200 text-xs">
            <div className="flex items-center gap-1 text-warm-600">
              <Clock className="w-3.5 h-3.5" />
              <span className="font-bold">{recipe.prepTime + recipe.cookTime}</span>
              <span>دقيقة</span>
            </div>
            <div className="flex items-center gap-1 text-warm-600">
              <Users className="w-3.5 h-3.5" />
              <span className="font-bold">{recipe.servings}</span>
              <span>أشخاص</span>
            </div>
            <div className="flex items-center gap-1 text-warm-600">
              <ChefHat className="w-3.5 h-3.5" />
              <span className="font-bold">{recipe.ingredients.length}</span>
              <span>مكونات</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
