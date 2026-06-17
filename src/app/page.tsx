import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { AppPreviewSection } from "@/components/sections/app-preview-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqSection } from "@/components/sections/faq-section";
import { DownloadSection } from "@/components/sections/download-section";
import { FloatingElements } from "@/components/shared/floating-elements";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <FloatingElements />
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <AppPreviewSection />
      <TestimonialsSection />
      <FaqSection />
      <DownloadSection />
      <Footer />
    </main>
  );
}
