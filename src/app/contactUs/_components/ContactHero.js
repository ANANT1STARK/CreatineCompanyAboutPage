
import Image from 'next/image';
import NavigationMenu from '@/commonComponents/NavigationMenu';
import ContactIntro from './ContactIntro';
import ContactForm from './ContactForm';

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#2A1608] px-6 py-6 sm:px-10 sm:py-8">
      <Image
        src="/images/contact-hero-bg.png"
        alt=""
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/50" />

      <div className="relative z-10">
              <NavigationMenu
                backgroundImage="/images/contact-hero-bg.png"
              />

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-10">
          <ContactIntro />
          <ContactForm />
        </div>

        <div className="h-10 sm:h-6" />
      </div>
    </section>
  );
}