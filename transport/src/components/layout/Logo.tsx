import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Brand mark + wordmark. `tone` controls text colour for dark or light backgrounds. */
export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const onDark = tone === "light";
  return (
    <Link href="/" aria-label={`${siteConfig.name} home`} className={cn("group inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 40" className="size-10 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#60a5fa" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#logo-g)" />
        <path d="M11 28.5 18.6 11h2.8L29 28.5h-3.4l-1.7-4.1h-7.8l-1.7 4.1H11Z" fill="#fff" />
        <path d="M17.4 21.5h5.2L20 15.1l-2.6 6.4Z" fill="#1d4ed8" />
        <path d="M8 31.5c7-3.2 17-3.2 24 0" stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[19px] font-bold tracking-tight", onDark ? "text-white" : "text-navy-900")}>
          {siteConfig.shortName}
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-semibold tracking-[0.32em] uppercase",
            onDark ? "text-brand-400" : "text-brand-600",
          )}
        >
          Transport
        </span>
      </span>
    </Link>
  );
}
