import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, type LucideIcon } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { StepProgress } from "@/components/step-progress";

/**
 * Introduction d'une page de détail ou d'un assistant :
 * fil d'Ariane (`text-xs`), titre de page + sous-titre, actions, et, pour un
 * assistant, la progression segmentée.
 *
 * `title` peut être un nœud (ex. un champ de renommage dans un <h1>) ;
 * `subtitle` indique typiquement « Étape 2 sur 6 · Coûts ».
 */
export function PageIntro({
  breadcrumb,
  title,
  subtitle,
  icon,
  actions,
  steps,
  activeIndex = 0,
  completedCount = 0,
}: {
  /** Le dernier élément est la page courante (non cliquable, tronqué). */
  breadcrumb: { label: string; href?: string }[];
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: LucideIcon;
  actions?: ReactNode;
  steps?: { label: string; href: string }[];
  activeIndex?: number;
  completedCount?: number;
}) {
  return (
    <div className="flex flex-col gap-5">
      <nav aria-label="Fil d'Ariane" className="flex items-center gap-1 text-xs text-muted-foreground">
        {breadcrumb.map((item, i) => {
          const isLast = i === breadcrumb.length - 1;
          return (
            <span key={`${item.label}-${i}`} className="flex min-w-0 items-center gap-1">
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                <span className="min-w-0 truncate text-foreground">{item.label}</span>
              )}
              {!isLast && <ChevronRight className="size-3.5 shrink-0" />}
            </span>
          );
        })}
      </nav>
      <PageHeader title={title} subtitle={subtitle} icon={icon} actions={actions} />
      {steps && steps.length > 0 && (
        <StepProgress steps={steps} activeIndex={activeIndex} completedCount={completedCount} />
      )}
    </div>
  );
}
