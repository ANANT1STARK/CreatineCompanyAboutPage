import { mono } from "@/commonComponents/fonts";
import HeroSection from './_components/HeroSection';
import WhyChooseUs from './_components/WhyChooseUs';
import FaqSection from '@/commonComponents/FaqSection';
import Footer from "@/commonComponents/Footer";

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