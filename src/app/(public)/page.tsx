import ChuiGallerySection from "@/components/home/ChuiGallerySection";
import CustomerReviewSection from "@/components/home/CustomerReviewSection";
import DifferenceSection from "@/components/home/DifferenceSection";
import FAQSection from "@/components/home/FAQSection";
import HelpSection from "@/components/home/HelpSection";
import HeroSection from "@/components/home/HeroSection";
import OrderSection from "@/components/home/OrderSection";
import WhyUsSection from "@/components/home/WhyUsSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <DifferenceSection />
      <WhyUsSection />
      <CustomerReviewSection />
      <FAQSection />
      <ChuiGallerySection />
      <OrderSection />
      <HelpSection />
    </div>
  );
}
