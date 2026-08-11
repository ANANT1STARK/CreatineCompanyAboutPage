import Image from 'next/image';
import { anton, mono } from '@/commonComponents/fonts';

export default function FeaturedPost() {
  return (
    <section className="px-6 pb-14 sm:px-10">
      <div className="grid gap-8 sm:grid-cols-2 sm:items-center sm:gap-10">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
          <Image
            src="/images/man-bottle.png"
            alt="Man training with a shaker bottle"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h2 className={`${anton.className} text-3xl leading-tight text-[#502300] sm:text-4xl`}>
            POWER YOUR TRAINING, BUILD YOUR STRENGTH
          </h2>
          <p className={`${mono.className} mt-4 max-w-md text-sm leading-relaxed text-[#502300]/90`}>
            Creatine is one of the most researched and effective supplements for improving
            strength, power, and high-intensity training performance. By supporting your
            muscles&apos; ability to produce quick energy, creatine can help you train harder,
            recover better, and make consistent progress over time.
          </p>
          <button
            className={`${anton.className} mt-6 inline-flex items-center gap-3 rounded-md bg-[#A87847] px-6 py-3 text-sm tracking-wide text-white transition hover:opacity-90`}
          >
            READ MORE <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}