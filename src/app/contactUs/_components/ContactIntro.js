import { anton, mono } from '@/commonComponents/fonts';

export default function ContactIntro() {
  return (
    <div className="text-white">
      <h1 className={`${anton.className} text-6xl leading-[0.9] tracking-wide sm:text-7xl lg:text-8xl`}>
        GET IN
        <br />
        TOUCH
      </h1>
      <p className={`${mono.className} mt-6 max-w-sm text-sm leading-relaxed text-white/85`}>
        We love to hear from you. Reach out with comments, questions and feedback. Our lovely
        team will reply as quickly as we can.
      </p>
      <p className={`${mono.className} mt-4 max-w-sm text-sm leading-relaxed text-white/85`}>
        Feel free to shoot us an email care <span className="font-bold text-white">@thecreatine.co</span>
      </p>
    </div>
  );
}