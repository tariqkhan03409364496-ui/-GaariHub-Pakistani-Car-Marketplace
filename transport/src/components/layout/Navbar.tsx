"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock3, Mail, Menu, Phone, X } from "lucide-react";
import { mainNav, siteConfig, whatsappLink } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open, close it with Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar (desktop) */}
      <div
        className={cn(
          "hidden overflow-hidden border-b border-white/10 bg-navy-950 text-[13px] text-white/70 transition-all duration-500 lg:block",
          scrolled ? "max-h-0 border-transparent opacity-0" : "max-h-10 opacity-100",
        )}
      >
        <Container className="flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={siteConfig.contact.phoneHref} className="inline-flex items-center gap-2 transition hover:text-white">
              <Phone className="size-3.5 text-brand-400" /> {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-2 transition hover:text-white">
              <Mail className="size-3.5 text-brand-400" /> {siteConfig.contact.email}
            </a>
          </div>
          <span className="inline-flex items-center gap-2">
            <Clock3 className="size-3.5 text-brand-400" /> 24/7 operations desk across the UAE
          </span>
        </Container>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "transition-all duration-500",
          solid
            ? "border-b border-white/10 bg-navy-950/90 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.5)] backdrop-blur-xl"
            : "bg-gradient-to-b from-navy-950/60 to-transparent",
        )}
      >
        <Container className={cn("flex items-center justify-between transition-all duration-500", scrolled || open ? "h-16" : "h-20")}>
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors",
                    active ? "text-white" : "text-white/70 hover:text-white",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand-500"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.contact.phoneHref}
              className="hidden items-center gap-3 pr-2 text-white xl:inline-flex"
              aria-label={`Call ${siteConfig.contact.phone}`}
            >
              <span className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5">
                <Phone className="size-4 text-brand-400" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] tracking-wider text-white/55 uppercase">Call us 24/7</span>
                <span className="text-sm font-semibold">{siteConfig.contact.phone}</span>
              </span>
            </a>
            <ButtonLink href="/booking" className="hidden sm:inline-flex">
              Book Now <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </Container>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-navy-950 lg:hidden"
          >
            <Container className="flex min-h-full flex-col py-6">
              <nav aria-label="Mobile" className="flex flex-col">
                {mainNav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-semibold",
                        isActive(pathname, item.href) ? "text-white" : "text-white/70",
                      )}
                    >
                      {item.label}
                      <ArrowRight className="size-5 text-brand-400" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto grid gap-3 pt-10">
                <ButtonLink href="/booking" size="lg" onClick={() => setOpen(false)}>
                  Book Now <ArrowRight className="size-4" />
                </ButtonLink>
                <ButtonLink href={whatsappLink()} variant="whatsapp" size="lg">
                  <WhatsappIcon className="size-5" /> Chat on WhatsApp
                </ButtonLink>
                <a href={siteConfig.contact.phoneHref} className="py-3 text-center text-sm text-white/60">
                  Or call <span className="font-semibold text-white">{siteConfig.contact.phone}</span>
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
