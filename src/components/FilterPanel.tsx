import { Clock, ChefHat, Utensils, Filter, Globe } from 'lucide-react';
import { categories, cuisines, difficulties } from '../data/recipes';
import type { FilterState, Difficulty, Cuisine, RecipeCategory } from '../types';

interface FilterPanelProps {
  filters: FilterState;
  setFilters: (f: FilterState) => void;
  totalResults: number;
}

const timeOptions: Array<{ value: number | null; label: string }> = [
  { value: 30, label: 'أقل من 30 دقيقة' },
  { value: 60, label: 'أقل من ساعة' },
  { value: 120, label: 'أقل من ساعتين' },
  { value: null, label: 'أي وقت' },
];

type CategoryFilter = RecipeCategory | 'الكل';
type CuisineFilter = Cuisine | 'الكل';
type DifficultyFilter = Difficulty | 'الكل';

export default function FilterPanel({ filters, setFilters, totalResults }: FilterPanelProps) {
  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters({ ...filters, [key]: value });
  };

  return (
    <div className="space-y-6 lg:sticky lg:top-28">
      {/* Result count */}
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-xl font-bold text-warm-800 flex items-center gap-2">
          <Filter className="w-5 h-5 text-saffron-600" />
          تصفية النتائج
        </h3>
        <span className="text-sm font-bold text-saffron-700 bg-saffron-100 px-3 py-1 rounded-full">
          {totalResults} وصفة
        </span>
      </div>

      {/* Category */}
      <div className="bg-cream-50 rounded-2xl p-5 border border-cream-300/50">
        <h4 className="flex items-center gap-2 font-bold text-warm-800 mb-3">
          <Utensils className="w-4 h-4 text-saffron-600" />
          نوع الطبق
        </h4>
        <div className="space-y-1.5">
          <button
            onClick={() => update('category', 'الكل' as CategoryFilter)}
            className={`w-full text-right px-3 py-2 rounded-xl text-sm font-medium transition-all ${
              filters.category === 'الكل'
                ? 'bg-saffron-600 text-white shadow-md'
                : 'text-warm-700 hover:bg-cream-200'
            }`}
          >
            🍽️ كل الأنواع
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => update('category', cat.name as CategoryFilter)}
              className={`w-full text-right px-3 py-2 rounded-xl text-sm font-medium transition-all flex items-center justify-between ${
                filters.category === cat.name
                  ? 'bg-saffron-600 text-white shadow-md'
                  : 'text-warm-700 hover:bg-cream-200'
              }`}
            >
              <span>{cat.icon} {cat.name}</span>
              {filters.category === cat.name && (
                <span className="text-xs">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Cuisine */}
      <div className="bg-cream-50 rounded-2xl p-5 border border-cream-300/50">
        <h4 className="flex items-center gap-2 font-bold text-warm-800 mb-3">
          <Globe className="w-4 h-4 text-saffron-600" />
          المطبخ
        </h4>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update('cuisine', 'الكل' as CuisineFilter)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              filters.cuisine === 'الكل'
                ? 'bg-saffron-600 text-white shadow-md'
                : 'bg-cream-200 text-warm-700 hover:bg-cream-300'
            }`}
          >
            الكل
          </button>
          {cuisines.map((c) => (
            <button
              key={c.name}
              onClick={() => update('cuisine', c.name as CuisineFilter)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                filters.cuisine === c.name
                  ? 'bg-saffron-600 text-white shadow-md'
                  : 'bg-cream-200 text-warm-700 hover:bg-cream-300'
              }`}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Time */}
      <div className="bg-cream-50 rounded-2xl p-5 border border-cream-300/50">
        <h4 className="flex items-center gap-2 font-bold text-warm-800 mb-3">
          <Clock className="w-4 h-4 text-saffron-600" />
          الوقت
        </h4>
        <div className="space-y-1.5">
          {timeOptions.map((opt) => (
            <button
              key={opt.label}
              onClick={() => update('maxTime', opt.value)}
              className={`w-full text-right px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                filters.maxTime === opt.value
                  ? 'bg-saffron-600 text-white shadow-md'
                  : 'text-warm-700 hover:bg-cream-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div className="bg-cream-50 rounded-2xl p-5 border border-cream-300/50">
        <h4 className="flex items-center gap-2 font-bold text-warm-800 mb-3">
          <ChefHat className="w-4 h-4 text-saffron-600" />
          مستوى الصعوبة
        </h4>
        <div className="flex gap-2">
          <button
            onClick={() => update('difficulty', 'الكل' as DifficultyFilter)}
            className={`flex-1 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              filters.difficulty === 'الكل'
                ? 'bg-saffron-600 text-white shadow-md'
                : 'bg-cream-200 text-warm-700 hover:bg-cream-300'
            }`}
          >
            الكل
          </button>
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => update('difficulty', d as DifficultyFilter)}
              className={`flex-1 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                filters.difficulty === d
                  ? 'bg-saffron-600 text-white shadow-md'
                  : 'bg-cream-200 text-warm-700 hover:bg-cream-300'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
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
        className="w-full px-4 py-3 rounded-2xl border-2 border-saffron-300 text-saffron-700 hover:bg-saffron-100 font-bold text-sm transition-all"
      >
        إعادة تعيين الفلاتر
      </button>
    </div>
  );
}
