'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { anton } from './fonts';

// Hero text sequence: each slide slides up from below, holds, then slides up and
// out again as the next one takes its place. Advance is driven by scroll position
// (not a timer) — the hero pins in place while the page scrolls through it. The
// last slide stays on screen once reached.
const HERO_SLIDES = [
  {
    kind: 'title',
    text: 'About The Creatine Company',
  },
  {
    kind: 'body',
    text: "At The Creatine Company, we believe that great performance starts with the right foundation. Our mission is to make premium-quality creatine simple, accessible, and convenient for everyone—from first-time gym-goers to professional athletes.",
  },
  {
    kind: 'body',
    text: "We focus on clean, science-backed formulations with no unnecessary fillers, delivering effective daily nutrition that supports strength, power, recovery, and long-term performance. Every product is designed to fit seamlessly into your lifestyle, whether you're at the gym, at work, or on the move.",
  },
];

function HeroSlides({ index }) {
  return (
    <div className="relative mx-auto h-[220px] w-full max-w-4xl overflow-hidden px-6 sm:h-[260px]">
      {HERO_SLIDES.map((slide, i) => {
        const position = i < index ? '-translate-y-full opacity-0' : i > index ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100';
        return (
          <div
            key={slide.text}
            className={`absolute inset-0 flex items-center justify-center text-center transition-all duration-[900ms] ease-in-out ${position}`}
          >
            {slide.kind === 'title' ? (
              <h1
                className="underline decoration-2 underline-offset-8 text-white"
                style={{
                  fontFamily: `'Victory Striker Sans Demo', ${anton.style.fontFamily}, sans-serif`,
                  fontWeight: 400,
                  fontSize: 'clamp(2.25rem, 7vw, 6.8rem)',
                  lineHeight: 1,
                }}
              >
                {slide.text}
              </h1>
            ) : (
              <p
                className="uppercase text-white"
                style={{
                  fontFamily: `'Tungsten', ${anton.style.fontFamily}, sans-serif`,
                  fontWeight: 400,
                  fontSize: 'clamp(0.85rem, 1.7vw, 1.35rem)',
                  lineHeight: 1.5,
                  maxWidth: '46rem',
                }}
              >
                {slide.text}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollableDistance = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      const progress = scrollableDistance > 0 ? scrolled / scrollableDistance : 0;
      const i = Math.min(HERO_SLIDES.length - 1, Math.floor(progress * HERO_SLIDES.length));
      setIndex(i);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Custom brand fonts used in the hero carousel. Drop the actual font files at
          the paths below (public/fonts/...) and these will take over automatically —
          until then, text falls back to Anton / sans-serif so nothing breaks. */}
      <style jsx global>{`
        @font-face {
          font-family: 'Victory Striker Sans Demo';
          src: url('/fonts/victory-striker-sans-demo.woff2') format('woff2');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Tungsten';
          src: url('/fonts/tungsten-semibold.woff2') format('woff2');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }
      `}</style>

      <section ref={sectionRef} className="relative" style={{ height: '260vh' }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0b1a2b]">
          <Image
            src="/images/hero-bg.jpg"
            alt="Athlete holding a Creatine + Taurine sachet outdoors"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Logo */}
          <div className="absolute left-6 top-6 flex items-center gap-2 text-white sm:left-10 sm:top-8">
            <svg viewBox="0 0 40 30" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 26 12 8l6 10 4-6 16 14" />
            </svg>
            <div className="leading-none">
              <p className={`${anton.className} text-sm tracking-wide`}>THE</p>
              <p className={`${anton.className} -mt-1 text-sm tracking-wide`}>CREATINE</p>
              <p className="mt-0.5 text-[8px] tracking-[0.2em]">COMPANY</p>
            </div>
          </div>

          <div className="absolute bottom-4 left-0 right-0 sm:bottom-8">
            <HeroSlides index={index} />
          </div>
        </div>
      </section>
    </>
  );
}