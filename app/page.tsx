import { EnquirySection } from "@/components/sections/EnquirySection";
import { HomeHighlights } from "@/components/sections/HomeHighlights";
import { ServicesRail } from "@/components/sections/ServicesRail";
import { ServicesTicker } from "@/components/sections/ServicesTicker";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CinematicHero } from "@/components/sections/CinematicHero";

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <WhyChooseUs />
      <ServicesTicker />
      <ServicesRail />
      <HomeHighlights />
      <EnquirySection />
    </>
  );
}
