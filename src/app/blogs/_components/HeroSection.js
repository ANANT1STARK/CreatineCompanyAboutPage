import Image from 'next/image';
import { anton, mono } from '@/commonComponents/fonts';
import { MenuIcon } from './icons';

function HeroCopy() {
  return (
    <>
      <h1 className={`${anton.className} text-6xl leading-[0.9] tracking-wide sm:text-7xl lg:text-8xl`}>
        BLOGS
      </h1>
      <div className="mt-3 inline-block -rotate-2 bg-[#A87847] px-4 py-1 sm:px-6 sm:py-2">
        <span
          className={`${anton.className} block text-4xl leading-[0.95] tracking-wide text-[#FDF1DA] sm:text-5xl lg:text-6xl`}
        >
          AND ARTICLES
        </span>
      </div>
      <p className={`${mono.className} mt-6 max-w-md text-sm leading-relaxed text-white/85`}>
        Explore practical guides, science-based articles, dosage tips, common myths, and the
        latest research to help you understand creatine and make smarter choices for your
        fitness journey.
      </p>
    </>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-black px-6 pt-6 text-white sm:px-10 sm:pt-8">
      <nav className="relative z-20 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <Image src="/images/real-logo.png" alt="The Creatine Company" width={125} height={99} />
        </div>
        <button aria-label="Open menu" className="rounded-md p-2 hover:bg-white/10">
          <MenuIcon className="h-6 w-6" />
        </button>
      </nav>

      {/* Mobile: image stacked above text */}
      <div className="relative z-10 mt-8 pb-14 sm:hidden">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-xs">
          <Image
            src="/images/hero-bg-blogs.png"
            alt="The Creatine Company — Creatine + Taurine tube"
            fill
            priority
            className="object-contain"
          />
        </div>
        <div className="mt-8">
          <HeroCopy />
        </div>
      </div>

      {/* Desktop: full-bleed product image on the left, copy overlaid on the right */}
      <div className="relative hidden sm:block">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[48%] lg:w-[42%]">
          <Image
            src="/images/hero-bg-blogs.png"
            alt="The Creatine Company — Creatine + Taurine tube"
            fill
            priority
            className="object-contain object-left"
          />
        </div>
        <div className="relative z-10 flex min-h-[620px] items-center justify-end py-16 lg:min-h-[760px]">
          <div className="max-w-md lg:max-w-lg">
            <HeroCopy />
          </div>
        </div>
      </div>
    </section>
  );
}