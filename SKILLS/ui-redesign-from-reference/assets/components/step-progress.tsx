import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Progression segmentée d'un assistant : un segment par étape (plein si
 * active, atténué si franchie), libellés cliquables à partir de `sm`.
 */
export function StepProgress({
  steps,
  activeIndex,
  completedCount,
}: {
  steps: { label: string; href: string }[];
  activeIndex: number;
  /** Nombre d'étapes déjà validées (les premières `completedCount`). */
  completedCount: number;
}) {
  return (
    <ol
      className="grid gap-1.5 sm:gap-2"
      style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      aria-label="Étapes"
    >
      {steps.map((step, i) => {
        const isActive = i === activeIndex;
        const isDone = i < completedCount;
        return (
          <li key={step.href}>
            <Link
              href={step.href}
              aria-current={isActive ? "step" : undefined}
              aria-label={`Étape ${i + 1} : ${step.label}`}
              className="group flex flex-col gap-2 rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full transition-colors",
                  isActive
                    ? "bg-primary"
                    : isDone
                      ? "bg-primary/35 group-hover:bg-primary/50"
                      : "bg-secondary group-hover:bg-accent"
                )}
              />
              <span
                className={cn(
                  "hidden truncate text-xs sm:block",
                  isActive ? "font-medium text-foreground" : "text-muted-foreground group-hover:text-foreground"
                )}
              >
                {step.label}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
