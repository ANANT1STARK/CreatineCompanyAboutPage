import Image from 'next/image';
import { anton, mono } from '../commonComponents/fonts';
import FaqSection from '../commonComponents/FaqSection';
import Footer from '../commonComponents/Footer';

const C = {
  cream: '#FDF1DA',
  dark: '#502300',
  footer: '#462300',
  mid: '#A87847',
  faq: '#82572B',
  tan: '#BD966E',
  hero: '#0b1a2b',
};

const flavors = ['BLUE RASPBERRY', 'GREEN APPLE', 'MANGO', 'STRAWBERRY'];

const myths = [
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

const benefits = [
  { title: 'PRE-MEASURED DOSE', body: 'Get the right amount, every time.' },
  { title: 'NO SCOOP.\nNO MESS.\nNO GUESSWORK.', body: '' },
  { title: 'TAKE IT ANYWHERE', body: 'Gym. Office. Travel. Just grab & go.' },
  { title: 'SIMPLE. PROVEN. EFFECTIVE', body: '' },
];

export default function HomePage() {
  // Duplicate the cards so the CSS marquee can loop seamlessly.
  const mythLoop = [...myths, ...myths];

  return (
    <main className="overflow-hidden bg-[#FDF1DA] text-[#502300]">
      {/* HERO */}
      <section className="relative aspect-[16/9] min-h-[250px] overflow-hidden bg-[#0b1a2b] text-white sm:min-h-0">
        <Image
          src="/images/hero-home.png"
          alt="Creatine Monohydrate"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/10" />

        <header className="absolute inset-x-0 top-0 z-10 flex items-start justify-between px-3 py-3 sm:px-6 sm:py-5 lg:px-10 lg:py-7">
          <Image
            src="/images/real-logo.png"
            alt="The Creatine Company"
            width={125}
            height={99}
            className="h-auto w-[72px] sm:w-[92px] lg:w-[125px]"
          />

          <button
            aria-label="Open menu"
            className="flex h-7 w-9 items-center justify-center sm:h-8 sm:w-10"
          >
            <span className="relative block h-3 w-7 border-y border-white sm:w-8">
              <span className="absolute left-0 top-1/2 w-full -translate-y-1/2 border-t border-white" />
            </span>
          </button>
        </header>

        <div className="absolute left-[41%] top-[17%] z-[2] w-[54%] max-w-[760px] sm:left-[42%] sm:top-[20%] sm:w-[52%] lg:top-[22%]">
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
            className={`${mono.className} mt-2 max-w-[620px] text-[6px] leading-[1.35] sm:mt-4 sm:text-[10px] md:text-sm lg:text-xl`}
          >
            Build more strength, recover faster, and power every workout with scientifically researched Creatine Monohydrate.
            Pure performance. Zero compromise.
          </p>

          <a
            href="#why"
            className={`${anton.className} mt-2 inline-flex items-center gap-1 bg-[#FDF1DA] px-2 py-1 text-[7px] text-[#502300] transition-transform hover:scale-105 sm:mt-4 sm:px-3 sm:py-2 sm:text-xs md:text-sm`}
          >
            KNOW MORE <span>→</span>
          </a>
        </div>
      </section>

      {/* STRENGTH STATEMENT */}
      <section
        id="why"
        className="bg-[#502300] px-6 py-12 text-center text-[#FDF1DA] sm:px-10 sm:py-16 md:py-20"
      >
        <h2
          className={`${anton.className} mx-auto max-w-5xl text-[clamp(2.7rem,5.8vw,6.5rem)] leading-[0.88] uppercase`}
        >
          Elevate Your Strength
          <br />
          And Dominate
          <br />
          Every Training Session
          <br />
          Today
        </h2>

        <p
          className={`${mono.className} mx-auto mt-7 max-w-3xl text-[9px] leading-[1.5] sm:text-xs`}
        >
          Unlock your full athletic potential with premium Creatine Monohydrate, formulated to help increase strength,
          improve power output, and support lean muscle growth.
        </p>
      </section>

      {/* FLAVOURS */}
      <section className="bg-[#FDF1DA] px-5 py-8 sm:px-10 sm:py-12 md:py-16">
        <div className="mx-auto grid max-w-[1500px] items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
          <div className="pl-2 sm:pl-5">
            <h2
              className={`${anton.className} text-[clamp(2.2rem,4.5vw,5.3rem)] leading-[0.84] uppercase`}
            >
              We Have 30
            </h2>
            <div className="-ml-1 mt-1 inline-block -rotate-[2deg] bg-[#A87847] px-3 py-1 text-white sm:px-5 sm:py-2">
              <span
                className={`${anton.className} text-[clamp(2rem,4.2vw,5rem)] leading-[0.84] uppercase`}
              >
                Freaking
              </span>
            </div>
            <h2
              className={`${anton.className} mt-1 text-[clamp(2.2rem,4.5vw,5.3rem)] leading-[0.84] uppercase`}
            >
              Delicious Flavours
            </h2>
            <div className="mt-7 flex max-w-md flex-wrap gap-2">
              {flavors.map((flavor) => (
                <span
                  key={flavor}
                  className={`${anton.className} border border-[#A87847] px-2 py-1 text-xs sm:text-sm`}
                >
                  {flavor}
                </span>
              ))}
            </div>
          </div>

          <div className="relative aspect-[1.328/1] overflow-hidden">
            <Image
              src="/images/30-freaking-flavors-1.png"
              alt="Creatine flavour"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* PERFORMANCE SACHETS */}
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

      {/* MYTHS */}
      <section className="bg-[#FDF1DA] px-5 py-10 sm:px-10 sm:py-14 md:py-20">
        <div className="mx-auto grid max-w-[1500px] items-center gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10 lg:grid-cols-[0.3fr_0.7fr]">
          {/* heading stays on the left on desktop */}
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

          {/* right-side continuously moving cards */}
          <div className="relative min-w-0 overflow-hidden py-1">
            {/* soft fades create the disappearing-card effect at both edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FDF1DA] via-[#FDF1DA]/80 to-transparent sm:w-16 lg:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FDF1DA] via-[#FDF1DA]/80 to-transparent sm:w-16 lg:w-24" />

            <div className="myth-marquee flex w-max gap-4">
              {mythLoop.map((myth, index) => (
                <article
                  key={`${myth.title}-${index}`}
                  className="w-[250px] flex-none rounded-[3px] bg-[#A87847] p-5 text-[#FDF1DA] sm:w-[300px] sm:p-6 lg:w-[330px]"
                >
                  <div className="text-3xl leading-none">“</div>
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
            from { transform: translateX(0); }
            to { transform: translateX(calc(-50% - 8px)); }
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

      {/* TAKE IT ANYWHERE */}
      <section className="bg-[#502300] text-white">
        <div className="grid min-h-[420px] md:min-h-[560px] md:grid-cols-2">
          {/* image is ONLY on the left */}
          <div className="relative min-h-[360px] overflow-hidden md:min-h-0">
            <Image
              src="/images/hero-4.png"
              alt="Creatine sachet in pocket"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* clean brown panel on the right — no image underneath */}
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
                Pocket-sized convenience for your active lifestyle. Take your daily creatine anywhere, anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SINGLE SERVE */}
      <section className="bg-[#FDF1DA] px-5 py-12 sm:px-10 sm:py-16 md:py-20">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
            <div>
              <span
                className={`${anton.className} block text-[clamp(2.2rem,4vw,4.8rem)] leading-[0.85] uppercase`}
              >
                Why
              </span>
              <span
                className={`${anton.className} mt-1 inline-block -rotate-[2deg] bg-[#A87847] px-3 py-1 text-[clamp(2.2rem,4vw,4.8rem)] leading-[0.85] uppercase text-white sm:px-5 sm:py-2`}
              >
                Single Serve
              </span>
              <h2
                className={`${anton.className} mt-1 text-[clamp(2.2rem,4vw,4.8rem)] leading-[0.85] uppercase`}
              >
                Creatine?
              </h2>
            </div>
            <div>
              <h3
                className={`${anton.className} text-[clamp(2rem,3.6vw,4.2rem)] uppercase leading-[0.85]`}
              >
                Creatine That Fits Our Lifestyle
              </h3>
              <p
                className={`${mono.className} mt-5 max-w-3xl text-[9px] leading-[1.55] sm:text-xs`}
              >
                Creatine is a naturally occurring compound that helps your body produce energy during high-intensity activity.
                You don&apos;t have to be a bodybuilder to use creatine. It can be a part of an active lifestyle for:
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <article
                key={item.title}
                className="border border-[#A87847] bg-[#BD966E]/30 p-5 sm:p-6"
              >
                <h4
                  className={`${anton.className} whitespace-pre-line text-2xl uppercase leading-[0.9] sm:text-3xl`}
                >
                  {item.title}
                </h4>
                {item.body && (
                  <p
                    className={`${mono.className} mt-5 text-[9px] leading-[1.5] sm:text-xs`}
                  >
                    {item.body}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {['Athletes', 'Active People', 'Fitness Enthusiasts', 'Ready When You Are', 'Tear. Mix. Train'].map(
              (item) => (
                <span
                  key={item}
                  className={`${anton.className} bg-[#502300] px-3 py-2 text-sm uppercase text-white sm:text-base`}
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* INSTAGRAM */}
      <section className="bg-[#FDF1DA] px-5 pb-16 pt-4 sm:px-10 sm:pb-20">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-7 flex items-end justify-between gap-6">
            <div>
              <span
                className={`${anton.className} block text-[clamp(2rem,3.5vw,4rem)] uppercase leading-none`}
              >
                Follow
              </span>
              <span
                className={`${anton.className} -mt-1 inline-block rotate-[1deg] bg-[#A87847] px-3 py-1 text-[clamp(2rem,3.5vw,4rem)] uppercase leading-none text-white sm:px-5 sm:py-2`}
              >
                The Creatine Company
              </span>
            </div>
            <span className={`${mono.className} hidden text-xs md:block`}>thecreatine.co</span>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {['1.png', '2.png', '3.png', '4.png'].map((file) => (
              <a
                key={file}
                href="https://www.instagram.com/the.creatine.company/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden bg-white"
              >
                <div className="relative aspect-[908/1578]">
                  <Image
                    src={`/images/instagram/${file}`}
                    alt="The Creatine Company Instagram post"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div
                  className={`${anton.className} flex items-center justify-between px-3 py-2 text-xs uppercase text-[#502300] sm:text-sm`}
                >
                  <span>thecreatine.co</span>
                  <span>View Profile</span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://www.instagram.com/the.creatine.company/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${anton.className} inline-flex items-center gap-3 bg-[#A87847] px-5 py-3 text-sm uppercase text-white transition-transform hover:scale-105 sm:text-base`}
            >
              Explore Our Instagram <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}