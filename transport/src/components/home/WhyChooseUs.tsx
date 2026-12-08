import Image from "next/image";
import { ArrowRight, BadgeCheck, Clock3, ReceiptText, ShieldCheck } from "lucide-react";
import { stats, whyChooseUs } from "@/lib/data/home";
import { images } from "@/lib/data/images";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = { shield: ShieldCheck, clock: Clock3, badge: BadgeCheck, receipt: ReceiptText } as const;

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-mist-50 py-24 lg:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-xl lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift sm:w-[82%]">
            <Image
              src={images.chauffeurWheel}
              alt="Professional chauffeur at the wheel"
              fill
              sizes="(min-width: 1024px) 460px, 82vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-10 hidden aspect-square w-[46%] overflow-hidden rounded-3xl border-[6px] border-mist-50 shadow-lift sm:block">
            <Image src={images.airportApron} alt="Aircraft at the airport gate" fill sizes="260px" className="object-cover" />
          </div>
          <div className="absolute top-8 -left-3 rounded-2xl bg-navy-900 px-6 py-5 text-white shadow-lift sm:-left-6">
            <p className="font-display text-4xl font-extrabold">
              {stats[0].value}
              {stats[0].suffix}
            </p>
            <p className="mt-1 text-sm text-white/65">Years moving the UAE</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Why choose us"
            title="The standard companies and families rely on"
            description="Every journey is backed by certified safety processes, live tracking and a team that answers the phone at 3 AM."
          />
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {whyChooseUs.map((item, i) => {
              const Icon = icons[item.icon];
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-600 shadow-card">
                    <Icon className="size-5.5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{item.body}</p>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.2} className="mt-12">
            <ButtonLink href="/about" variant="secondary">
              More about us <ArrowRight className="size-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
