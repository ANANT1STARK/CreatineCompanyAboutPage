'use client';

import Image from 'next/image';
import { anton } from '../fonts';

const INSTAGRAM_POSTS = [
  '1.png',
  '2.png',
  '3.png',
  '4.png',

  // Add more later:
  // '5.png',
  // '6.png',
  // '7.png',
];

const INSTAGRAM_URL = 'https://www.instagram.com/the.creatine.company/';

export default function InstagramSection() {
  // Duplicate posts so the marquee can loop continuously
  // without showing an empty gap.
  const posts = [...INSTAGRAM_POSTS, ...INSTAGRAM_POSTS];

  return (
    <section className="overflow-hidden bg-[#FDF1DA] px-5 pb-16 pt-6 sm:px-10 sm:pb-20 sm:pt-8">
      <div className="mx-auto max-w-[1500px]">
        {/* HEADING */}
        <div className="mb-7">
          <span
            className={`${anton.className} block text-[clamp(2rem,3.5vw,4rem)] uppercase leading-none text-[#502300]`}
          >
            Follow
          </span>

          <span
            className={`${anton.className} -mt-1 inline-block rotate-[1deg] bg-[#A87847] px-3 py-1 text-[clamp(2rem,3.5vw,4rem)] uppercase leading-none text-white sm:px-5 sm:py-2`}
          >
            The Creatine Company
          </span>
        </div>
      </div>

      {/* SLIDER */}
      <div className="relative w-full overflow-hidden">
        {/* LEFT FADE */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-[#FDF1DA] via-[#FDF1DA]/80 to-transparent sm:w-16 lg:w-24" />

        {/* RIGHT FADE */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-[#FDF1DA] via-[#FDF1DA]/80 to-transparent sm:w-16 lg:w-24" />

        {/* MOVING TRACK */}
        <div className="instagram-track flex w-max gap-3 sm:gap-5">
          {posts.map((file, index) => (
            <a
              key={`${file}-${index}`}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-card block w-[145px] flex-none overflow-hidden bg-white sm:w-[210px] md:w-[230px] lg:w-[260px]"
            >
              {/* IMAGE */}
              <div className="relative aspect-[908/1578]">
                <Image
                  src={`/images/instagram/${file}`}
                  alt="The Creatine Company Instagram post"
                  fill
                  sizes="(max-width: 640px) 145px, (max-width: 768px) 210px, (max-width: 1024px) 230px, 260px"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              {/* BOTTOM INFO */}
              <div
                className={`${anton.className} flex items-center justify-between gap-2 px-2 py-2 text-[9px] uppercase text-[#502300] sm:px-3 sm:py-2 sm:text-xs`}
              >
                <span>thecreatine.co</span>

                <span>View Profile</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* BUTTON */}
      <div className="mt-8 text-center">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${anton.className} inline-flex items-center gap-3 bg-[#A87847] px-5 py-3 text-sm uppercase text-white transition-transform duration-300 hover:scale-105 sm:text-base`}
        >
          Explore Our Instagram
          <span>→</span>
        </a>
      </div>

      {/* SLIDER CSS */}
      <style jsx>{`
        .instagram-track {
          animation: instagram-scroll 30s linear infinite;
          will-change: transform;
        }

        .instagram-track:hover {
          animation-play-state: paused;
        }

        @keyframes instagram-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 10px));
          }
        }

        @media (max-width: 767px) {
          .instagram-track {
            animation-duration: 20s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .instagram-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}