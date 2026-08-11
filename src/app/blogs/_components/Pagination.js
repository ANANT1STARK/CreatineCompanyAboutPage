import { anton } from '@/commonComponents/fonts';

export default function Pagination() {
  return (
    <div className={`${anton.className} mt-12 flex items-center justify-center gap-3 text-sm`}>
      {[1, 2, 3].map((p) => (
        <button
          key={p}
          className={`flex h-9 w-9 items-center justify-center rounded-md transition ${
            p === 1 ? 'bg-[#502300] text-white' : 'text-[#502300] hover:bg-[#502300]/10'
          }`}
        >
          {p}
        </button>
      ))}
      <button aria-label="Next page" className="flex h-9 items-center px-2 text-[#502300] hover:opacity-70">
        »
      </button>
    </div>
  );
}