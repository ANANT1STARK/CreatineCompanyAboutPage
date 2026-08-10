import { mono } from './_components/fonts';
import HeroSection from './_components/HeroSection';
import WhyChooseUs from './_components/WhyChooseUs';
import FaqSection from './_components/FaqSection';
import Footer from './_components/Footer';

export default function AboutPage() {
  return (
    <main className={mono.className}>
      <HeroSection />
      <WhyChooseUs />
      <FaqSection />
      <Footer />
    </main>
  );
}