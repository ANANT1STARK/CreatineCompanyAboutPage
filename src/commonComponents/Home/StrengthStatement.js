import { anton, mono } from '../fonts';

export default function StrengthStatement() {
  return (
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
        Unlock your full athletic potential with premium Creatine
        Monohydrate, formulated to help increase strength, improve power
        output, and support lean muscle growth.
      </p>
    </section>
  );
}