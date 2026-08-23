export type Difficulty = 'سهل' | 'متوسط' | 'صعب';

export type RecipeCategory =
  | 'مقبلات'
  | 'أطباق رئيسية'
  | 'حلويات'
  | 'مشروبات'
  | 'سلطات';

export type Cuisine =
  | 'عربي'
  | 'إيطالي'
  | 'فرنسي'
  | 'أمريكي'
  | 'آسيوي'
  | 'هندي'
  | 'تركي'
  | 'مغربي'
  | 'مصري'
  | 'لبناني'
  | 'متوسطي'
  | 'يوناني'
  | 'عالمي';

export interface Recipe {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  category: RecipeCategory;
  cuisine: Cuisine;
  prepTime: number; // minutes
  cookTime: number; // minutes
  servings: number;
  difficulty: Difficulty;
  rating: number; // 0-5
  ingredients: string[];
  steps: string[];
  tags: string[];
  featured?: boolean;
}

export interface FilterState {
  search: string;
  category: RecipeCategory | 'الكل';
  cuisine: Cuisine | 'الكل';
  difficulty: Difficulty | 'الكل';
  maxTime: number | null;
}
