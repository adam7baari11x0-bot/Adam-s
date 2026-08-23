import { Link } from 'react-router-dom';
import { ChefHat, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-4">🍳</div>
        <h1 className="font-display text-6xl font-bold text-warm-900 mb-2">
          404
        </h1>
        <h2 className="font-heading text-2xl font-bold text-warm-800 mb-3">
          الوصفة غير موجودة
        </h2>
        <p className="text-warm-600 mb-8 leading-relaxed">
          يبدو أن هذه الوصفة غير متوفرة أو تم نقلها
          <br />
          لنعدك لصفحة الوصفات ونختار شيئاً شهياً
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-warm-800 text-white font-bold hover:bg-warm-900 transition-colors"
          >
            <Home className="w-5 h-5" />
            الصفحة الرئيسية
          </Link>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-cream-50 border-2 border-warm-200 text-warm-800 font-bold hover:bg-cream-100 transition-colors"
          >
            <ChefHat className="w-5 h-5" />
            كل الوصفات
          </Link>
        </div>
      </div>
    </div>
  );
}
