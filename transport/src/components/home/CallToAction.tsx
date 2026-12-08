import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { images } from "@/lib/data/images";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsappIcon } from "@/components/ui/SocialIcons";

export function CallToAction() {
  return (
    <section className="py-24 lg:py-28">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <Image
            src={images.dubaiSkyline}
            alt=""
            fill
            sizes="(min-width: 1240px) 1240px, 100vw"
            className="-z-20 object-cover opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-brand-700/40" />
          <div className="max-w-2xl">
            <span className="eyebrow text-brand-400">Ready when you are</span>
            <h2 className="mt-4 text-3xl leading-tight font-bold text-white sm:text-5xl">
              Let&apos;s plan your next journey together.
            </h2>
            <p className="mt-5 text-lg text-white/70">
              Tell us where you&apos;re going and we&apos;ll send a tailored, all-inclusive quote — usually within the hour.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/booking" size="lg">
                Book Now <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href={whatsappLink()} size="lg" variant="whatsapp">
                <WhatsappIcon className="size-5" /> WhatsApp us
              </ButtonLink>
              <ButtonLink href={siteConfig.contact.phoneHref} size="lg" variant="ghost-light">
                <Phone className="size-4" /> {siteConfig.contact.phone}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
