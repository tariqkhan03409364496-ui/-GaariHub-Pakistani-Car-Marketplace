import type { Metadata } from "next";
import { ArrowLeft, Bus, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative isolate flex flex-1 items-center overflow-hidden bg-navy-950 pt-40 pb-24">
        <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="absolute top-1/2 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-3xl" />
        <Container className="text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl border border-white/10 bg-white/5 text-brand-400">
            <Bus className="size-7" />
          </span>
          <p className="mt-8 font-display text-[7rem] leading-none font-extrabold bg-gradient-to-b from-brand-400/80 to-brand-400/5 bg-clip-text text-transparent sm:text-[10rem]">
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">This route doesn&apos;t exist</h1>
          <p className="mx-auto mt-4 max-w-md text-lg text-white/65">
            The page you&apos;re looking for may have moved or never existed. Let&apos;s get you back on track.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" size="lg">
              <ArrowLeft className="size-4" /> Back to home
            </ButtonLink>
            <ButtonLink href={siteConfig.contact.phoneHref} size="lg" variant="ghost-light">
              <Phone className="size-4" /> Call {siteConfig.contact.phone}
            </ButtonLink>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
