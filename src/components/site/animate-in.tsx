import { useRef, type ElementType, type ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const hiddenVariants = {
  "fade-up": "opacity-0 translate-y-8",
  "fade-in": "opacity-0",
  "fade-left": "opacity-0 -translate-x-8",
  "fade-right": "opacity-0 translate-x-8",
  "scale-in": "opacity-0 scale-95",
} as const;

type AnimateVariant = keyof typeof hiddenVariants;

export function AnimateIn({
  children,
  className,
  delay = 0,
  variant = "fade-up",
  immediate = false,
  as: Component = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: AnimateVariant;
  immediate?: boolean;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, rootMargin: immediate ? "0px" : undefined });
  const reducedMotion = useReducedMotion();
  const visible = immediate || inView || reducedMotion;

  return (
    <Component
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        visible ? "opacity-100 translate-x-0 translate-y-0 scale-100" : hiddenVariants[variant],
        className,
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
}
