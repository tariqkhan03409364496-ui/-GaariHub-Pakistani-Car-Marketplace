import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", tone = "light", className }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <span className={cn("eyebrow", dark && "text-brand-400", align === "center" && "justify-center")}>{eyebrow}</span>
      <h2
        className={cn(
          "mt-4 text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-[2.75rem]",
          dark && "text-white",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/65" : "text-ink-500")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
