import Image from 'next/image';
import { anton, mono } from '../fonts';

export default function TakeCreatineAnywhere() {
  return (
    <section className="bg-[#502300] text-white">
      <div className="grid min-h-[420px] md:min-h-[560px] md:grid-cols-2">

        {/* Image - LEFT */}
        <div className="relative min-h-[360px] overflow-hidden md:min-h-0">
          <Image
            src="/images/hero-4.png"
            alt="Creatine sachet in pocket"
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Text - RIGHT */}
        <div className="flex items-center bg-[#502300] px-7 py-12 sm:px-10 md:px-[7%] lg:px-[8%]">
          <div className="w-full max-w-[760px]">

            <h2
              className={`${anton.className} text-[clamp(2.2rem,3.7vw,5.2rem)] uppercase leading-[0.85]`}
            >
              Take Your Daily Creatine
            </h2>

            <div className="mt-2 inline-block max-w-full -rotate-[1.4deg] bg-[#A87847] px-3 py-2 text-white sm:px-5 sm:py-2.5">
              <span
                className={`${anton.className} text-[clamp(2.2rem,3.7vw,5.1rem)] uppercase leading-[0.82]`}
              >
                Anywhere. Anytime.
              </span>
            </div>

            <p
              className={`${mono.className} mt-6 max-w-[720px] text-[9px] leading-[1.5] sm:text-xs lg:text-sm`}
            >
              Pocket-sized convenience for your active lifestyle. Take your
              daily creatine anywhere, anytime.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}