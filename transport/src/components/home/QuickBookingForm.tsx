"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin, Navigation, Users } from "lucide-react";
import { services } from "@/lib/data/services";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Fields = { service: string; pickup: string; destination: string; date: string; passengers: string };
type Errors = Partial<Record<keyof Fields, string>>;

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

const noopSubscribe = () => () => {};

function validate(v: Fields, minDate: string): Errors {
  const e: Errors = {};
  if (v.pickup.trim().length < 3) e.pickup = "Enter a pickup location";
  if (v.destination.trim().length < 3) e.destination = "Enter a destination";
  if (!v.date) e.date = "Choose a date";
  else if (minDate && v.date < minDate) e.date = "Date can't be in the past";
  const n = Number(v.passengers);
  if (!Number.isInteger(n) || n < 1 || n > 500) e.passengers = "1 – 500";
  return e;
}

/**
 * Compact booking form in the hero. It validates the basics and then hands the
 * details to the full booking page (/booking) as URL parameters, so the customer
 * never has to type them twice.
 */
export function QuickBookingForm() {
  const router = useRouter();
  const id = useId();
  const [values, setValues] = useState<Fields>({
    service: services[0].slug,
    pickup: "",
    destination: "",
    date: "",
    passengers: "1",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  // Read on the client only, so the server-rendered HTML never depends on the visitor's clock.
  const minDate = useSyncExternalStore(noopSubscribe, todayISO, () => "");

  function update<K extends keyof Fields>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values, minDate);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    const params = new URLSearchParams({
      service: values.service,
      pickup: values.pickup.trim(),
      destination: values.destination.trim(),
      date: values.date,
      passengers: values.passengers,
    });
    router.push(`/booking?${params.toString()}`);
  }

  const label = "mb-1.5 block text-xs font-semibold tracking-wide text-ink-500 uppercase";
  const iconCls = "pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-ink-400";
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${id}-${k}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Fields) => ({
    id: `${id}-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-error` : undefined,
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Quick booking"
      className="rounded-3xl border border-white/60 bg-white/95 p-6 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.55)] backdrop-blur-xl sm:p-7"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Get an instant quote</h2>
          <p className="mt-1 text-sm text-ink-500">Reply within 60 minutes, 24/7.</p>
        </div>
        <span className="hidden rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 sm:inline">
          No booking fees
        </span>
      </div>

      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor={`${id}-service`} className={label}>
            Service
          </label>
          <select
            {...a11y("service")}
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10"
          >
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-pickup`} className={label}>
            Pickup location
          </label>
          <div className="relative">
            <MapPin className={iconCls} />
            <input
              {...a11y("pickup")}
              value={values.pickup}
              onChange={(e) => update("pickup", e.target.value)}
              placeholder="e.g. Dubai International Airport T3"
              autoComplete="off"
              className="field pl-10"
            />
          </div>
          {err("pickup")}
        </div>

        <div>
          <label htmlFor={`${id}-destination`} className={label}>
            Destination
          </label>
          <div className="relative">
            <Navigation className={iconCls} />
            <input
              {...a11y("destination")}
              value={values.destination}
              onChange={(e) => update("destination", e.target.value)}
              placeholder="e.g. Business Bay, Dubai"
              autoComplete="off"
              className="field pl-10"
            />
          </div>
          {err("destination")}
        </div>

        <div className="grid grid-cols-[1.4fr_1fr] gap-4">
          <div>
            <label htmlFor={`${id}-date`} className={label}>
              Date
            </label>
            <div className="relative">
              <CalendarDays className={iconCls} />
              <input
                {...a11y("date")}
                type="date"
                min={minDate || undefined}
                value={values.date}
                onChange={(e) => update("date", e.target.value)}
                className={cn("field pl-10", !values.date && "text-ink-400")}
              />
            </div>
            {err("date")}
          </div>
          <div>
            <label htmlFor={`${id}-passengers`} className={label}>
              Passengers
            </label>
            <div className="relative">
              <Users className={iconCls} />
              <input
                {...a11y("passengers")}
                type="number"
                inputMode="numeric"
                min={1}
                max={500}
                value={values.passengers}
                onChange={(e) => update("passengers", e.target.value)}
                className="field pl-10"
              />
            </div>
            {err("passengers")}
          </div>
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting}>
        {submitting ? "Opening booking…" : "Continue to booking"}
        <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
      </Button>
    </form>
  );
}
