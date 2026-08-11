import { anton } from './fonts';

const MARQUEE_ITEMS = new Array(10).fill('THECREATINECO');

export default function Marquee() {
  return (
    <>
      <div className="overflow-hidden bg-[#FDF1DA] py-6">
        <div className="marquee-track flex w-max">
          {[0, 1].map((dupe) => (
            <div key={dupe} className="flex shrink-0">
              {MARQUEE_ITEMS.map((label, i) => (
                <span
                  key={`${dupe}-${i}`}
                  className={`${anton.className} mx-4 text-4xl tracking-wide sm:text-6xl ${
                    i % 2 === 0 ? 'text-[#462300]/15' : 'text-[#A87847]'
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .marquee-track {
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}