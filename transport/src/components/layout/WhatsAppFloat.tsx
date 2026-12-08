import { whatsappLink } from "@/config/site";
import { WhatsappIcon } from "@/components/ui/SocialIcons";

/** Floating WhatsApp shortcut, bottom-right on every public page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 sm:right-7 sm:bottom-7"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-900 opacity-0 shadow-card transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Need a quick quote?
      </span>
      <span className="relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-25 [animation-duration:2.5s]" />
        <WhatsappIcon className="relative size-7" />
      </span>
    </a>
  );
}
