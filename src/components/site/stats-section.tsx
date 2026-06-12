import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/site-data";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function formatStatValue(value: number, localeFormat?: boolean) {
  if (localeFormat) return value.toLocaleString("pt-BR");
  return String(value);
}

function StatItem({
  prefix,
  suffix,
  value,
  label,
  localeFormat,
  delay,
}: (typeof stats)[number] & { delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, rootMargin: "0px 0px -10% 0px" });
  const reducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setCurrent(value);
      return;
    }

    if (!inView) return;

    const duration = 1800;
    let frame = 0;
    let start: number | undefined;

    const tick = (timestamp: number) => {
      if (start === undefined) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCurrent(Math.round(value * easeOutCubic(progress)));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion, value]);

  return (
    <div
      ref={ref}
      className={cn(
        "text-center transition-all duration-700 ease-out md:text-left motion-reduce:transition-none",
        inView || reducedMotion ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <dt className="font-serif text-4xl font-bold text-navy md:text-5xl">
        {prefix}
        {formatStatValue(current, localeFormat)}
        {suffix}
      </dt>
      <dd className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{label}</dd>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="border-y border-border bg-secondary" aria-label="Números do escritório">
      <div className="container-x grid grid-cols-2 gap-8 py-14 md:grid-cols-4">
        <dl className="contents">
          {stats.map((stat, index) => (
            <StatItem key={stat.label} {...stat} delay={index * 120} />
          ))}
        </dl>
      </div>
    </section>
  );
}
