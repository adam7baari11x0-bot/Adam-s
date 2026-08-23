import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import { recipes } from '../data/recipes';
import type { FilterState, RecipeCategory, Cuisine, Difficulty } from '../types';

export default function Recipes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    search: searchParams.get('q') || '',
    category: (searchParams.get('category') as RecipeCategory) || 'الكل',
    cuisine: (searchParams.get('cuisine') as Cuisine) || 'الكل',
    difficulty: (searchParams.get('difficulty') as Difficulty) || 'الكل',
    maxTime: searchParams.get('time') ? Number(searchParams.get('time')) : null,
  });

  // Sync URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set('q', filters.search);
    if (filters.category !== 'الكل') params.set('category', filters.category);
    if (filters.cuisine !== 'الكل') params.set('cuisine', filters.cuisine);
    if (filters.difficulty !== 'الكل') params.set('difficulty', filters.difficulty);
    if (filters.maxTime) params.set('time', String(filters.maxTime));
    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams]);

  // Filter recipes
  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      // Search by name or ingredient
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase().trim();
        const inTitle = r.title.toLowerCase().includes(q);
        const inDesc = r.description.toLowerCase().includes(q);
        const inIngredient = r.ingredients.some((i) => i.toLowerCase().includes(q));
        const inTag = r.tags.some((t) => t.toLowerCase().includes(q));
        if (!inTitle && !inDesc && !inIngredient && !inTag) return false;
      }

      if (filters.category !== 'الكل' && r.category !== filters.category) return false;
      if (filters.cuisine !== 'الكل' && r.cuisine !== filters.cuisine) return false;
      if (filters.difficulty !== 'الكل' && r.difficulty !== filters.difficulty) return false;
      if (filters.maxTime && r.prepTime + r.cookTime > filters.maxTime) return false;

      return true;
    });
  }, [filters]);

  const isFiltered =
    filters.search ||
    filters.category !== 'الكل' ||
    filters.cuisine !== 'الكل' ||
    filters.difficulty !== 'الكل' ||
    filters.maxTime !== null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1.5 rounded-full bg-saffron-100 text-saffron-700 text-xs font-bold">
              مكتبة الوصفات
            </span>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-warm-900">
              كل الوصفات
            </h1>
            <p className="mt-3 text-warm-600 max-w-xl mx-auto">
              ابحثي، صفّي، واكتشفي الوصفة المثالية لكل مناسبة
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <SearchBar
              value={filters.search}
              onChange={(v) => setFilters({ ...filters, search: v })}
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile filter button */}
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-cream-50 border-2 border-warm-200 text-warm-800 font-bold"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {showFilters ? 'إخفاء الفلاتر' : 'إظهار الفلاتر'}
            {isFiltered && (
              <span className="w-2 h-2 rounded-full bg-saffron-600"></span>
            )}
          </button>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Filters Sidebar */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <FilterPanel
              filters={filters}
              setFilters={setFilters}
              totalResults={filtered.length}
            />
          </aside>

          {/* Results */}
          <div>
            {/* Active filters */}
            {isFiltered && (
              <div className="mb-6 flex flex-wrap gap-2 items-center">
                <span className="text-sm font-bold text-warm-600">فلاتر نشطة:</span>
                {filters.search && (
                  <button
                    onClick={() => setFilters({ ...filters, search: '' })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-saffron-100 text-saffron-700 text-xs font-bold hover:bg-saffron-200 transition-colors"
                  >
                    بحث: "{filters.search}"
                    <X className="w-3 h-3" />
                  </button>
                )}
                {filters.category !== 'الكل' && (
                  <button
                    onClick={() => setFilters({ ...filters, category: 'الكل' })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-saffron-100 text-saffron-700 text-xs font-bold hover:bg-saffron-200 transition-colors"
                  >
                    {filters.category}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {filters.cuisine !== 'الكل' && (
                  <button
                    onClick={() => setFilters({ ...filters, cuisine: 'الكل' })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-saffron-100 text-saffron-700 text-xs font-bold hover:bg-saffron-200 transition-colors"
                  >
                    مطبخ: {filters.cuisine}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {filters.difficulty !== 'الكل' && (
                  <button
                    onClick={() => setFilters({ ...filters, difficulty: 'الكل' })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-saffron-100 text-saffron-700 text-xs font-bold hover:bg-saffron-200 transition-colors"
                  >
                    صعوبة: {filters.difficulty}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {filters.maxTime && (
                  <button
                    onClick={() => setFilters({ ...filters, maxTime: null })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-saffron-100 text-saffron-700 text-xs font-bold hover:bg-saffron-200 transition-colors"
                  >
                    حتى {filters.maxTime} دقيقة
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            {/* Results count */}
            <div className="mb-6 flex items-baseline justify-between">
              <p className="text-warm-700 font-medium">
                <span className="font-bold text-warm-900">{filtered.length}</span>{' '}
                {filtered.length === 1 ? 'وصفة' : 'وصفة'}
                {filters.search && (
                  <span className="text-warm-500 mr-1">
                    لـ "{filters.search}"
                  </span>
                )}
              </p>
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((recipe, i) => (
                  <RecipeCard key={recipe.id} recipe={recipe} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-cream-100 rounded-3xl border border-cream-300/50">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="font-heading text-2xl font-bold text-warm-800 mb-2">
                  لا توجد وصفات مطابقة
                </h3>
                <p className="text-warm-600 mb-6">
                  جربي تغيير الفلاتر أو البحث بكلمة أخرى
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      search: '',
                      category: 'الكل',
                      cuisine: 'الكل',
                      difficulty: 'الكل',
                      maxTime: null,
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-saffron-600 text-white font-bold hover:bg-saffron-700 transition-colors"
                >
                  إعادة تعيين الفلاتر
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
