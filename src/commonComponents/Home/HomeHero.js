import Image from 'next/image';
import { anton, mono } from '../fonts';
import NavigationMenu from '../NavigationMenu';

export default function HomeHero() {
  return (
    <section className="relative aspect-[16/9] min-h-[250px] overflow-hidden bg-[#0b1a2b] text-white sm:min-h-0">

      {/* Background */}
      <Image
        src="/images/hero-home.png"
        alt="Creatine Monohydrate"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/10" />

      {/* Global Navigation */}
      <NavigationMenu backgroundImage="/images/hero-home.png" />

      {/* Logo */}
      <header className="absolute inset-x-0 top-0 z-10 flex items-start px-3 py-3 sm:px-6 sm:py-5 lg:px-10 lg:py-7">
        <Image
          src="/images/real-logo.png"
          alt="The Creatine Company"
          width={125}
          height={99}
          className="h-auto w-[72px] sm:w-[92px] lg:w-[125px]"
        />
      </header>

      {/* Hero Copy */}
      <div
        className="
          hero-copy-animation
          absolute
          left-[42%]
          right-[10px]
          top-[17%]
          z-[2]
          min-w-0
          overflow-hidden

          sm:left-[42%]
          sm:right-[10%]
          sm:top-[20%]
          sm:w-[52%]

          lg:top-[22%]
          lg:max-w-[760px]
        "
      >
        <h1
          className={`${anton.className} text-[clamp(2rem,5vw,6.8rem)] leading-[0.84] uppercase tracking-tight`}
        >
          Unleash Your Strength
        </h1>

        <div className="mt-2 inline-block max-w-full -rotate-[1.4deg] bg-[#FDF1DA] px-2 py-1.5 text-[#502300] sm:mt-3 sm:px-5 sm:py-3">
          <span
            className={`${anton.className} text-[clamp(0.9rem,2.25vw,3.1rem)] leading-none`}
          >
            Pure Creatine Monohydrate
          </span>
        </div>
       <p
  className={`${mono.className} mt-2 w-[75%] lg:w-full max-w-full break-words whitespace-normal text-[8px] leading-[1.4] sm:mt-4 sm:max-w-[620px] sm:text-[10px] md:text-sm lg:text-xl`}
>
          Build more strength, recover faster, and power every workout with
          scientifically researched Creatine Monohydrate. Pure performance.
          Zero compromise.
        </p>

        <a
          href="#why"
          className={`${anton.className} mt-2 inline-flex items-center gap-1 bg-[#FDF1DA] px-2 py-1 text-[10px] text-[#502300] transition-transform hover:scale-105 sm:mt-4 sm:px-3 sm:py-2 sm:text-xs md:text-sm`}
        >
          KNOW MORE <span>→</span>
        </a>
      </div>
    </section>
  );
}