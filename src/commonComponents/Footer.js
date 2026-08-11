import { anton } from './fonts';
import { IconPinterest, IconInstagram, IconX, IconYoutube } from '../app/about/_components/icons';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#462300] px-6 pb-8 pt-8 text-white sm:px-10 sm:pt-12">
      {/* wave divider — cream wave sitting over the footer's top edge */}
      <svg
        viewBox="0 0 1920 263"
        preserveAspectRatio="none"
        className="absolute -top-px left-0 h-16 w-full sm:h-24"
        aria-hidden="true"
      >
        <path
          d="M221.5 192.499C127.9 215.699 34.8333 161.166 0 130.999V0H1919C1922.17 83.3333 1927.6 248 1920 226C1912.4 204 1840.5 180 1800 195.5C1761 206 1721.5 252.3 1685.5 261.5C1640.5 273 1574.5 156.499 1526.5 216.999C1488.1 265.399 1434.83 249.166 1413 234.999C1411.17 230.333 1406.3 215.099 1401.5 191.499C1396.7 167.899 1350 153.333 1327.5 148.5C1323.5 147 1331.1 142.399 1293.5 91.9993C1255.9 41.5992 1222 58 1201.5 77.4993C1176.5 113 1158.6 197.399 1123 216.999C1087.4 236.599 989.167 195.166 944.5 171.999C877.5 173 823 206 814 202.999C771.167 179.333 671.1 144.1 613.5 192.499C555.9 240.899 513.5 226.999 499.5 214C482.5 202 464.5 157.5 402.5 163.5C325 171 344 110 337.5 63.9997C332.3 27.1997 293.667 36.9997 275 46.4997C268.2 126.9 261 177.5 221.5 192.499Z"
          fill="#FDF1DA"
        />
      </svg>

      <div className="relative pt-14 sm:pt-20">
        <h2 className={`${anton.className} text-center text-3xl tracking-wide sm:text-5xl`}>
          #TheCreatineCompany
        </h2>

        <div className="mt-6 flex items-center justify-center gap-16 [&_svg]:h-8 [&_svg]:w-auto">
          <a href="#" aria-label="Pinterest" className="hover:opacity-70">
            <IconPinterest className="h-8 w-8" />
          </a>
          <a href="#" aria-label="Instagram" className="hover:opacity-70">
            <IconInstagram className="h-8 w-8" />
          </a>
          <a href="#" aria-label="X" className="hover:opacity-70">
            <IconX className="h-8 w-8" />
          </a>
          <a href="#" aria-label="YouTube" className="hover:opacity-70">
            <IconYoutube className="h-15 w-15" />
          </a>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-10 sm:grid-cols-3 sm:gap-6">
          <div className={`${anton.className} text-lg`}>
            <a href="#" className="hover:opacity-70">CREATINE FLAVOUR</a>
          </div>
          <nav className={`${anton.className} space-y-1 text-lg`}>
            <a href="/about" className="block hover:opacity-70">ABOUT</a>
            <a href="/contact" className="block hover:opacity-70">CONTACT</a>
            <a href="/shop" className="block hover:opacity-70">SHOP</a>
          </nav>
          <div>
            <p className="text-xs leading-relaxed text-white/80">
              Get Exclusive Early Access and Stay Informed About Product Updates, Events, and
              More!
            </p>
            <form className="mt-4 flex items-end gap-3 border-b border-white/60 pb-2">
              <input
                type="email"
                required
                placeholder="ENTER YOUR EMAIL"
                className={`${anton.className} w-full bg-transparent text-sm tracking-wide text-white placeholder-white/70 outline-none`}
              />
              <button type="submit" aria-label="Subscribe" className="hover:opacity-70">
                →
              </button>
            </form>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-5xl flex-col-reverse items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row">
          <p>Copyright © {new Date().getFullYear()} the creatine company - All Rights Reserved</p>
          <a href="/privacy-policy" className="hover:opacity-70">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}