import Image from 'next/image';
import { anton, mono } from '../fonts';

export default function PerformanceSachets() {
  return (
    <section className="relative aspect-video overflow-hidden bg-[#502300] text-white">
      
      <Image
        src="/images/home-3.png"
        alt="Daily performance sachets"
        fill
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/5" />

      <div className="absolute right-[7%] top-1/2 z-[2] w-[43%] -translate-y-1/2">
        <h2
          className={`${anton.className} text-[clamp(2.4rem,5vw,6rem)] leading-[0.83] uppercase`}
        >
          10 Daily
        </h2>

        <div className="mt-1 inline-block -rotate-[1.5deg] bg-[#A87847] px-3 py-2 sm:px-5">
          <span
            className={`${anton.className} text-[clamp(2rem,4vw,4.8rem)] leading-[0.82] uppercase`}
          >
            Performance Sachets
          </span>
        </div>

        <p
          className={`${mono.className} mt-4 text-[8px] leading-[1.4] sm:text-xs`}
        >
          Pre-measured for convenience.
          <br />
          No Scoop. No Mess.
        </p>
      </div>

    </section>
  );
}