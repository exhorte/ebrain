"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type CreateOption = { value: string; label: string; description?: string };

/**
 * Dialogue de création : nom + choix du point de départ en cartes radio.
 *
 * - Sans `trigger`, affiche le bouton noir principal (icône seule sous `sm`, pour
 *   tenir dans la barre supérieure mobile). Avec `trigger`, celui-ci ouvre le
 *   dialogue (lien de la barre latérale, bouton d'un état vide…).
 * - `action` est typiquement une Server Action ; sa redirection ferme le dialogue.
 * - Le formulaire envoie `name` (le nom saisi) et `option` (la valeur cochée).
 * - Fonctionne aussi ouvert depuis le tiroir mobile (Radix gère l'imbrication).
 */
export function CreateDialog({
  action,
  title = "Nouveau",
  description,
  triggerLabel = "Nouveau",
  trigger,
  nameLabel = "Nom",
  namePlaceholder,
  optionsLegend = "Point de départ",
  options = [],
  submitLabel = "Créer",
  pendingLabel = "Création…",
}: {
  action: (formData: FormData) => void | Promise<void>;
  title?: string;
  description?: string;
  triggerLabel?: string;
  trigger?: ReactNode;
  nameLabel?: string;
  namePlaceholder?: string;
  optionsLegend?: string;
  options?: CreateOption[];
  submitLabel?: string;
  pendingLabel?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button className="max-sm:w-9 max-sm:px-0">
            <Plus />
            <span className="max-sm:sr-only">{triggerLabel}</span>
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <form action={action} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="create-dialog-name">{nameLabel}</Label>
            <Input id="create-dialog-name" name="name" placeholder={namePlaceholder} required autoFocus />
          </div>

          {options.length > 0 && (
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-medium">{optionsLegend}</legend>
              {options.map((option, i) => (
                <label
                  key={option.value || "default"}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors",
                    "hover:bg-muted/50 has-[input:checked]:border-foreground has-[input:checked]:bg-muted/40",
                    "has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/40"
                  )}
                >
                  <input
                    type="radio"
                    name="option"
                    value={option.value}
                    defaultChecked={i === 0}
                    className="mt-0.5 size-4 shrink-0 accent-foreground"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium">{option.label}</span>
                    {option.description && (
                      <span className="text-xs text-muted-foreground">{option.description}</span>
                    )}
                  </span>
                </label>
              ))}
            </fieldset>
          )}

          <SubmitButton label={submitLabel} pendingLabel={pendingLabel} />
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? pendingLabel : label}
      {!pending && <ArrowRight />}
    </Button>
  );
}
