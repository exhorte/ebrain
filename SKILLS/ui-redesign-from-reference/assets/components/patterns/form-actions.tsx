"use client";

import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Barre de navigation d'un formulaire ou d'un assistant : « Précédent » (contour)
 * à gauche, action principale (noire) à droite, séparées du contenu par un filet.
 * Client Component : elle reçoit des gestionnaires d'événements.
 */
export function FormActions({
  hasPrevious = true,
  onPrevious,
  previousLabel = "Précédent",
  submitLabel = "Suivant",
  pendingLabel = "Enregistrement…",
  isSubmitting = false,
  isGoingBack = false,
}: {
  hasPrevious?: boolean;
  onPrevious?: () => void;
  previousLabel?: string;
  submitLabel?: string;
  pendingLabel?: string;
  isSubmitting?: boolean;
  isGoingBack?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-t pt-6">
      {hasPrevious ? (
        <Button type="button" variant="outline" size="lg" onClick={onPrevious} disabled={isGoingBack}>
          {isGoingBack ? <Loader2 className="animate-spin" /> : <ArrowLeft />}
          {previousLabel}
        </Button>
      ) : (
        <span />
      )}
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" />
            {pendingLabel}
          </>
        ) : (
          <>
            {submitLabel}
            <ArrowRight />
          </>
        )}
      </Button>
    </div>
  );
}
