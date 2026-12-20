"use client";

import { useId, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { FormSection } from "@/components/form-section";
import { cn } from "@/lib/utils";

/**
 * Section activable : un interrupteur dans l'en-tête affiche/masque les champs.
 * Désactivée, la carte passe en fond grisé sans ombre.
 */
export function ToggleSection({
  icon,
  title,
  description,
  active,
  onToggle,
  contentClassName = "grid gap-4 sm:grid-cols-2",
  children,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  active: boolean;
  onToggle: (active: boolean) => void;
  contentClassName?: string;
  children: ReactNode;
}) {
  const switchId = useId();
  return (
    <FormSection
      icon={icon}
      title={title}
      description={description}
      className={cn("transition-colors", !active && "bg-muted/40 shadow-none")}
      contentClassName={contentClassName}
      action={
        <div className="flex shrink-0 items-center gap-2 pt-1">
          <label htmlFor={switchId} className="hidden text-xs text-muted-foreground sm:block">
            {active ? "Activé" : "Désactivé"}
          </label>
          <Switch id={switchId} checked={active} onCheckedChange={onToggle} aria-label={`Activer ${title}`} />
        </div>
      }
    >
      {active ? children : null}
    </FormSection>
  );
}
