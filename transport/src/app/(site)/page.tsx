import { CallToAction } from "@/components/home/CallToAction";
import { FleetShowcase } from "@/components/home/FleetShowcase";
import { Hero } from "@/components/home/Hero";
import { ProcessAndStats } from "@/components/home/ProcessAndStats";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <WhyChooseUs />
      <FleetShowcase />
      <ProcessAndStats />
      <Testimonials />
      <CallToAction />
    </>
  );
}
