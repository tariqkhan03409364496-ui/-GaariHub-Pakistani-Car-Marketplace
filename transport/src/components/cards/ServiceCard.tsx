import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-soft transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
        <span className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-2xl bg-white/95 text-brand-600 shadow-soft backdrop-blur">
          <ServiceIcon name={service.icon} className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-semibold">{service.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-500">{service.summary}</p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 after:absolute after:inset-0 after:content-['']"
        >
          Learn more
          <ArrowUpRight className="size-4 text-brand-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
