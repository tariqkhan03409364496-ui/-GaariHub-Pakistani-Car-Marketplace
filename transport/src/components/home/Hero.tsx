"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock3, ShieldCheck, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { images } from "@/lib/data/images";
import { QuickBookingForm } from "./QuickBookingForm";

const ease = [0.16, 1, 0.3, 1] as const;

const trust = [
  { Icon: ShieldCheck, label: "RTA licensed & fully insured" },
  { Icon: Clock3, label: "24/7 operations desk" },
  { Icon: Star, label: "4.9 / 5 client rating" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <Image
        src={images.heroCoach}
        alt="Luxury coach on the road at dusk"
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[60%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/70 to-navy-950/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/50" />
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />

      <Container className="grid min-h-[100svh] items-center gap-12 pt-32 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pt-40 lg:pb-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] font-medium text-white/80 backdrop-blur-md"
          >
            <span className="size-1.5 rounded-full bg-brand-400 shadow-[0_0_12px_2px] shadow-brand-400/70" />
            Dubai · Abu Dhabi · Sharjah · Across the UAE
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="mt-7 text-[2.6rem] leading-[1.05] font-extrabold text-white sm:text-6xl lg:text-[4.25rem]"
          >
            Premium transport,
            <br />
            <span className="bg-gradient-to-r from-brand-400 via-sky-300 to-white bg-clip-text text-transparent">
              perfectly on time.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
          >
            Luxury coaches, airport transfers, corporate shuttles and chauffeur-driven cars — planned by experts and run
            around the clock for businesses, schools, events and travellers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <ButtonLink href="/booking" size="lg">
              Book Now <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="ghost-light">
              Explore Services
            </ButtonLink>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-7"
          >
            {trust.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm text-white/70">
                <Icon className="size-4.5 text-brand-400" /> {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          id="quick-booking"
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="w-full lg:max-w-md lg:justify-self-end"
        >
          <QuickBookingForm />
        </motion.div>
      </Container>
    </section>
  );
}
