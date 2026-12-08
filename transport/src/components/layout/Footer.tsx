import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { mainNav, siteConfig } from "@/config/site";
import { services } from "@/lib/data/services";
import { Container } from "@/components/ui/Container";
import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/ui/SocialIcons";
import { Logo } from "./Logo";

const socials = [
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedinIcon },
  { label: "X", href: siteConfig.social.x, Icon: XIcon },
];

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm font-semibold tracking-[0.14em] text-white uppercase">{children}</h3>;
}

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/65">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/15 blur-3xl" />
      <Container className="relative">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr] lg:gap-10 lg:py-20">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
              Premium passenger transport for businesses, schools, events and travellers across the UAE since{" "}
              {siteConfig.foundedYear}. Safe, punctual and beautifully maintained.
            </p>
            <ul className="mt-8 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Company</FooterHeading>
            <ul className="mt-6 space-y-3 text-[15px]">
              {[...mainNav.slice(1), { label: "Book a Trip", href: "/booking" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-6 space-y-3 text-[15px]">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Get in touch</FooterHeading>
            <ul className="mt-6 space-y-5 text-[15px]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand-400" />
                <span>{contact.address}</span>
              </li>
              <li>
                <a href={contact.phoneHref} className="flex gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 size-5 shrink-0 text-brand-400" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex gap-3 transition hover:text-white">
                  <Mail className="mt-0.5 size-5 shrink-0 text-brand-400" />
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock3 className="mt-0.5 size-5 shrink-0 text-brand-400" />
                <span>
                  {contact.hours.map((h) => (
                    <span key={h.days} className="block">
                      <span className="text-white/90">{h.days}:</span> {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-sm sm:flex-row">
          <p>
            © <CopyrightYear /> {siteConfig.legalName}. All rights reserved.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-1.5 transition hover:text-white">
            Request a corporate account <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
