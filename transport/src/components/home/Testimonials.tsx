import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data/home";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export function Testimonials() {
  return (
    <section className="bg-mist-50 py-24 lg:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Client stories"
          title="Trusted by event planners, HR teams and travellers"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className="h-full">
              <figure className="relative flex h-full flex-col rounded-3xl border border-mist-200 bg-white p-8 shadow-soft">
                <Quote className="absolute top-7 right-7 size-10 text-brand-100" aria-hidden="true" />
                <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-6 flex-1 text-[16.5px] leading-relaxed text-ink-700">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-mist-200 pt-6">
                  <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-navy-700 font-display text-sm font-bold text-white">
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink-900">{t.name}</span>
                    <span className="text-sm text-ink-500">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
