'use client';

import Image from 'next/image';
import { useState } from 'react';
import { anton } from '../fonts';

const FLAVOURS = [
  {
    name: 'MANGO',
    image: '/images/30-freaking-flavours/mango.png',
  },
  {
    name: 'BLUE RASPBERRY',
    image: '/images/30-freaking-flavours/blue-ruspberry.png',
  },
  {
    name: 'STRAWBERRY',
    image: '/images/30-freaking-flavours/strawberry.png',
  },
];

export default function FlavoursSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentFlavour = FLAVOURS[currentIndex];

  const goPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? FLAVOURS.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setCurrentIndex((prev) =>
      prev === FLAVOURS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="bg-[#FDF1DA] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto grid max-w-[1500px] items-center gap-6 sm:gap-8 md:grid-cols-[0.85fr_1.15fr] lg:gap-12">

        {/* =========================================
            LEFT — HEADING
        ========================================= */}

        <div className="relative z-10 pl-2 sm:pl-4 lg:pl-6">
          <h2
            className={`${anton.className} text-[clamp(2.5rem,5vw,5.5rem)] uppercase leading-[0.82] tracking-tight text-[#502300]`}
          >
            We Have 30
          </h2>

          <div className="mt-1 inline-block -rotate-[2deg] bg-[#A87847] px-3 py-1 sm:px-5 sm:py-2">
            <span
              className={`${anton.className} block text-[clamp(2.5rem,4.8vw,5.2rem)] uppercase leading-[0.82] text-[#FDF1DA]`}
            >
              Freaking
            </span>
          </div>

          <h2
            className={`${anton.className} mt-1 text-[clamp(2.5rem,5vw,5.5rem)] uppercase leading-[0.82] tracking-tight text-[#502300]`}
          >
            Delicious Flavours
          </h2>
        </div>

        {/* =========================================
            RIGHT — FLAVOUR SLIDER
        ========================================= */}

        <div className="relative min-w-0">

          {/* Image */}
          <div className="relative aspect-[1.35/1] w-full overflow-hidden rounded-[12px]">

            <Image
              key={currentFlavour.image}
              src={currentFlavour.image}
              alt={`${currentFlavour.name} creatine`}
              fill
              priority={currentIndex === 0}
              sizes="(max-width: 768px) 100vw, 65vw"
              className="object-cover"
            />

            {/* Flavour name */}
            <div className="absolute left-4 top-4 sm:left-6 sm:top-6 lg:left-7 lg:top-7">
              <span
                className={`
                  ${anton.className}
                  inline-block
                  -rotate-[2deg]
                  bg-[#0b5a9b]
                  px-2
                  py-1
                  text-[clamp(1.3rem,2.5vw,3rem)]
                  uppercase
                  leading-none
                  text-white
                  sm:px-3
                  sm:py-2
                `}
              >
                {currentFlavour.name}
              </span>
            </div>

          </div>

          {/* =========================================
              CONTROLS
          ========================================= */}

          <div className="absolute bottom-4 right-4 flex gap-2 sm:bottom-5 sm:right-5">

            {/* Previous */}
            <button
              type="button"
              onClick={goPrevious}
              aria-label="Previous flavour"
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                bg-[#502300]
                text-xl
                text-[#FDF1DA]
                transition-all
                duration-200
                hover:bg-[#A87847]
                active:scale-95

                sm:h-11
                sm:w-11
                sm:text-2xl
              "
            >
              ←
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Next flavour"
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                bg-[#502300]
                text-xl
                text-[#FDF1DA]
                transition-all
                duration-200
                hover:bg-[#A87847]
                active:scale-95

                sm:h-11
                sm:w-11
                sm:text-2xl
              "
            >
              →
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}