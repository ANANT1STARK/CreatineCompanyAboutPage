import { anton, mono } from '../fonts';

const MYTHS = [
  {
    title: 'You only need supplements if you’re a bodybuilder.',
    body: 'Many supplements can support everyday health, fitness, recovery, or nutritional needs for a wide range of people, depending on individual goals.',
  },
  {
    title: 'Creatine causes hair loss.',
    body: 'There is no strong scientific evidence proving that creatine directly causes hair loss.',
  },
  {
    title: 'Creatine increases DHT enough to cause baldness.',
    body: 'There is no strong evidence that creatine consistently raises DHT to levels that cause hair loss.',
  },
  {
    title: 'All supplements are the same.',
    body: 'Ingredient quality, purity, manufacturing standards, and dosage can vary significantly between brands.',
  },
];

export default function CreatineMyths() {
  const mythLoop = [...MYTHS, ...MYTHS];

  return (
    <section className="bg-[#FDF1DA] px-5 py-10 sm:px-10 sm:py-14 md:py-20">

      <div className="mx-auto grid max-w-[1500px] items-center gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10 lg:grid-cols-[0.3fr_0.7fr]">

        {/* Left heading */}
        <div className="relative z-20 shrink-0">
          <span
            className={`${anton.className} block text-[clamp(2rem,3vw,3.5rem)] uppercase leading-none`}
          >
            Common
          </span>

          <span
            className={`${anton.className} -mt-1 inline-block rotate-[-2deg] bg-[#A87847] px-3 py-1 text-[clamp(2rem,3.5vw,4rem)] uppercase leading-none text-white sm:px-5 sm:py-2`}
          >
            Creatine Myths
          </span>
        </div>

        {/* Carousel */}
        <div className="relative min-w-0 overflow-hidden py-1">

          {/* Left fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FDF1DA] via-[#FDF1DA]/80 to-transparent sm:w-16 lg:w-24" />

          {/* Right fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FDF1DA] via-[#FDF1DA]/80 to-transparent sm:w-16 lg:w-24" />

          <div className="myth-marquee flex w-max gap-4">
            {mythLoop.map((myth, index) => (
              <article
                key={`${myth.title}-${index}`}
                className="w-[250px] flex-none rounded-[3px] bg-[#A87847] p-5 text-[#FDF1DA] sm:w-[300px] sm:p-6 lg:w-[330px]"
              >
                <div className="text-3xl leading-none">
                  “
                </div>

                <h3
                  className={`${anton.className} mt-1 text-2xl uppercase leading-[0.92] sm:text-3xl`}
                >
                  {myth.title}
                </h3>

                <p
                  className={`${mono.className} mt-6 text-[10px] leading-[1.45] sm:text-xs`}
                >
                  {myth.body}
                </p>
              </article>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes myth-marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 8px));
          }
        }

        .myth-marquee {
          animation: myth-marquee 30s linear infinite;
          will-change: transform;
        }

        .myth-marquee:hover {
          animation-play-state: paused;
        }

        @media (max-width: 767px) {
          .myth-marquee {
            animation-duration: 24s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .myth-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}