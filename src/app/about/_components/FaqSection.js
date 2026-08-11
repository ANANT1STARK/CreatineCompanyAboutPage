'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { anton } from '../../../commonComponents/fonts';

const FAQS = [
  {
    q: 'What is creatine?',
    a: 'Creatine is a naturally occurring compound found in your muscles that helps produce energy during high-intensity exercise. Supplementing with creatine can improve strength, power, and athletic performance.',
  },
  {
    q: 'When should I take creatine?',
    a: 'Creatine can be taken any time of day. Many people prefer taking it around their workout, but consistency matters more than timing — the key is taking it daily.',
  },
  {
    q: 'How long does it take for creatine to work?',
    a: 'Most people notice benefits within 1-2 weeks of consistent daily use, with full saturation typically occurring around the 3-4 week mark.',
  },
  {
    q: 'Is creatine safe?',
    a: 'Yes. Creatine is one of the most researched supplements available and is considered safe for long-term use by healthy adults when taken as directed.',
  },
  {
    q: 'Does creatine cause hair loss?',
    a: 'There is no strong scientific evidence directly linking creatine supplementation to hair loss. Current research on this connection remains limited and inconclusive.',
  },
  {
    q: 'Will creatine make me gain weight?',
    a: 'Creatine can cause a small increase in water retention within the muscles early on. This is not fat gain, and often supports strength and performance gains over time.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative bg-[#FDF1DA] px-6 pb-20 text-[#3A2416] sm:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-[940px]">
          <h2 className={`${anton.className} text-5xl text-[#502300] sm:text-6xl md:text-7xl`}>
            Frequently
          </h2>
          <div className="-mt-2 inline-block rotate-[2.27deg] bg-[#A87847] px-6 py-1 sm:px-8">
            <h2 className={`${anton.className} text-5xl text-white sm:text-6xl md:text-7xl`}>
              Asked Questions
            </h2>
          </div>
        </div>

        <div className="mt-10 space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center justify-between rounded-md px-5 py-4 text-left text-lg font-bold text-white transition-colors sm:text-2xl ${
                    isOpen ? 'bg-[#5C3A22]' : 'bg-[#82572B]'
                  } ${anton.className}`}
                >
                  <span>{item.q.toUpperCase()}</span>
                  <span className="ml-4 flex h-12 w-12 flex-none items-center justify-center rounded border-2 border-white sm:h-14 sm:w-14">
                    {isOpen ? (
                      <X className="h-6 w-6 sm:h-7 sm:w-7" />
                    ) : (
                      <Plus className="h-6 w-6 sm:h-7 sm:w-7" />
                    )}
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden rounded-b-md bg-[#BD966E] transition-all duration-[900ms] ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 py-4 text-sm leading-relaxed text-[#3A2416] sm:text-base">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}