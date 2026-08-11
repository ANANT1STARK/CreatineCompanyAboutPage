import { anton } from '@/commonComponents/fonts';
import { SearchIcon } from '@/commonComponents/icons';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="mt-4 flex items-center gap-3 rounded-md bg-[#A87847] px-5 py-4">
      <SearchIcon className="h-5 w-5 shrink-0 text-[#FDF1DA]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="SEARCH..."
        className={`${anton.className} w-full bg-transparent text-sm tracking-wide text-[#FDF1DA] placeholder-[#FDF1DA]/80 outline-none`}
      />
    </div>
  );
}