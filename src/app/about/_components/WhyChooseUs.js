import { anton } from '../../../commonComponents/fonts';
import { IconPurity, IconSachet, IconFlask } from './icons';

const FEATURES = [
  { title: '100% Pure & High-Quality Creatine', icon: IconPurity },
  { title: 'Easy-to-Carry Single-Serve Sachets', icon: IconSachet },
  { title: 'Lab-Tested & Trusted Quality', icon: IconFlask },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#FDF1DA] px-6 pb-20 pt-20 text-[#3A2416] sm:px-10 md:pt-28">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className={`${anton.className} text-5xl text-[#502300] sm:text-6xl md:text-7xl`}>
          Why
        </h2>
        <div className="mx-auto -mt-2 inline-block -rotate-2 bg-[#A87847] px-6 py-1 sm:px-10">
          <h2 className={`${anton.className} text-5xl text-white sm:text-6xl md:text-7xl`}>
            Choose Us
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-6 text-sm sm:text-base" style={{ lineHeight: 2 }}>
          <p>
            At The Creatine Company, we believe creatine should be simple, effective, and
            uncompromising in quality. That&apos;s why we focus on delivering premium-grade
            creatine with exceptional purity, rigorous quality testing, and convenient
            single-serve sachets that fit seamlessly into your daily routine.
          </p>
          <p>
            Whether you&apos;re training for strength, muscle growth, or improved performance,
            every serving is designed to help you perform at your best—without unnecessary
            fillers or complexity.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-xl bg-[#A87847] px-6 py-8 text-lg font-bold leading-snug text-white sm:text-xl"
          >
            <f.icon className="mb-4 h-9 w-9" />
            {f.title.toUpperCase()}
          </div>
        ))}
      </div>
    </section>
  );
}