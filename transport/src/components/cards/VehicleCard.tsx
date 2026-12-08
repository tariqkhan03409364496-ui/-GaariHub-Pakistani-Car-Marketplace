import Image from "next/image";
import { ArrowRight, Check, Luggage, Users } from "lucide-react";
import type { Vehicle } from "@/types";
import { vehicleCategories } from "@/lib/data/fleet";
import { ButtonLink } from "@/components/ui/Button";

export function VehicleCard({ vehicle, maxFacilities = 3 }: { vehicle: Vehicle; maxFacilities?: number }) {
  const extra = vehicle.facilities.length - maxFacilities;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-soft transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist-100">
        <Image
          src={vehicle.image}
          alt={vehicle.name}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-navy-950/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {vehicleCategories[vehicle.category]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold">{vehicle.name}</h3>
        <dl className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-mist-50 px-3 py-2.5">
            <dt className="flex items-center gap-1.5 text-xs text-ink-500">
              <Users className="size-3.5" /> Passengers
            </dt>
            <dd className="mt-0.5 font-display text-lg font-bold text-ink-900">{vehicle.passengers}</dd>
          </div>
          <div className="rounded-xl bg-mist-50 px-3 py-2.5">
            <dt className="flex items-center gap-1.5 text-xs text-ink-500">
              <Luggage className="size-3.5" /> Luggage
            </dt>
            <dd className="mt-0.5 font-display text-lg font-bold text-ink-900">{vehicle.luggage} bags</dd>
          </div>
        </dl>
        <ul className="mt-5 flex-1 space-y-2 text-sm text-ink-500">
          {vehicle.facilities.slice(0, maxFacilities).map((f) => (
            <li key={f} className="flex items-center gap-2">
              <Check className="size-4 text-brand-600" /> {f}
            </li>
          ))}
          {extra > 0 && <li className="pl-6 text-xs text-ink-400">+ {extra} more amenities</li>}
        </ul>
        <ButtonLink href={`/booking?vehicle=${vehicle.slug}`} variant="outline" className="mt-6 w-full">
          Request a Quote <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
        </ButtonLink>
      </div>
    </article>
  );
}
