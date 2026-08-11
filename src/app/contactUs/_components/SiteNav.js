import Image from 'next/image';
import { MenuIcon } from '../../../commonComponents/icons';

export default function SiteNav({ className = '' }) {
  return (
    <nav className={`relative z-20 flex items-center justify-between text-white ${className}`}>
      <Image src="/images/real-logo.png" alt="The Creatine Company" width={125} height={99} />
      <button aria-label="Open menu" className="rounded-md p-2 hover:bg-white/10">
        <MenuIcon className="h-6 w-6" />
      </button>
    </nav>
  );
}