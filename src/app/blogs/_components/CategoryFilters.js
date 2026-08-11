import { anton } from '@/commonComponents/fonts';

export default function CategoryFilters({ categories, activeCategory, onSelect }) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`${anton.className} rounded-md border px-5 py-3 text-xs tracking-wide transition sm:text-sm ${
              isActive
                ? 'border-[#502300] bg-[#502300] text-white'
                : 'border-[#502300]/25 bg-transparent text-[#502300] hover:border-[#502300]'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}