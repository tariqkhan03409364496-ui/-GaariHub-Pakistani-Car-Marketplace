import { ArrowRight } from "lucide-react";
import { featuredFleet } from "@/lib/data/fleet";
import { VehicleCard } from "@/components/cards/VehicleCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FleetShowcase() {
  const vehicles = featuredFleet.slice(0, 4);
  return (
    <section className="py-24 lg:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our fleet"
          title="Immaculate vehicles for groups of 1 to 500"
          description="Late-model coaches, mini buses, vans, SUVs and luxury sedans — cleaned before every trip and serviced to manufacturer schedules."
        />
        {/* Swipeable row on phones, grid from tablet up */}
        <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4">
          {vehicles.map((v, i) => (
            <Reveal key={v.slug} delay={i * 0.08} className="h-full w-[82%] shrink-0 snap-start sm:w-auto">
              <VehicleCard vehicle={v} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <ButtonLink href="/fleet" variant="secondary">
            Explore the full fleet <ArrowRight className="size-4" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
