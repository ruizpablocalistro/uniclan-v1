import { ScrollLineMotif } from "@/components/motion/ScrollLineMotif";
import { ScrollSpineRail } from "@/components/motion/ScrollSpineRail";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SpecialtiesSection } from "@/components/sections/SpecialtiesSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { UnitsSection } from "@/components/sections/UnitsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";

export default function HomePage() {
  return (
    <div className="relative">
      <ScrollSpineRail />

      <HeroSection />
      <ScrollLineMotif
        variant="ecg-cross"
        className="bg-gradient-to-b from-white to-uniclan-ivory/75"
      />

      <AboutSection showPageLink />
      <ScrollLineMotif
        variant="care-flower"
        className="bg-gradient-to-b from-uniclan-ivory/75 to-white"
      />

      <ServicesSection />
      <ScrollLineMotif
        variant="stethoscope-heart"
        className="bg-gradient-to-b from-white to-uniclan-ivory"
      />

      <SpecialtiesSection />
      <DifferentialsSection />

      <ScrollLineMotif variant="three-nodes" className="bg-white" />
      <TestimonialsSection mode="preview" />

      <HowItWorksSection />
      <ScrollLineMotif
        variant="route-pin"
        className="bg-gradient-to-b from-white to-uniclan-ivory/80"
      />

      <UnitsSection />
      <FaqSection />

      <ScrollLineMotif
        variant="uniclan-heart"
        className="bg-gradient-to-b from-white to-uniclan-ivory"
      />
      <FinalCtaAndFormSection />
    </div>
  );
}
