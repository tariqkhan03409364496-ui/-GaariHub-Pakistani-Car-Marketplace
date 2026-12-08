import { processSteps, stats } from "@/lib/data/home";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "./CountUp";

export function ProcessAndStats() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-24 text-white lg:py-32">
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -top-32 -right-32 -z-10 size-[32rem] rounded-full bg-brand-600/25 blur-3xl" />
      <Container>
        <SectionHeading
          tone="dark"
          eyebrow="How it works"
          title="From request to arrival in three simple steps"
          description="No complicated forms or hidden charges — just a clear quote and a team that takes care of the rest."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 0.1}
              className="relative h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-colors duration-300 hover:border-brand-500/50 hover:bg-white/[0.07]"
            >
                <span className="font-display text-5xl font-extrabold bg-gradient-to-b from-brand-400 to-brand-400/20 bg-clip-text text-transparent">
                  0{i + 1}
                </span>
                <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{step.body}</p>
            </Reveal>
          ))}
        </ol>

        <dl className="mt-20 grid grid-cols-2 gap-y-10 border-t border-white/10 pt-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="flex flex-col-reverse px-2 text-center lg:border-l lg:border-white/10 lg:first:border-l-0">
              <dt className="mt-2 text-sm text-white/60">{s.label}</dt>
              <dd className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
