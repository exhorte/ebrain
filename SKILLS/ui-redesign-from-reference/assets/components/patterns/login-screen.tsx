import type { ReactNode } from "react";
import { ArrowRight, Check, Lock, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";

/**
 * Écran de connexion en deux colonnes : formulaire à gauche (logo et bascule de
 * thème en haut, formulaire centré `max-w-sm`, copyright en bas) et panneau sombre
 * arrondi à droite (phrase forte + atouts séparés par des filets), masqué sous `lg`.
 *
 * Server Component : `action` est une Server Action ; `features` porte des icônes
 * (fonctions) qui ne traversent pas une frontière vers un composant client.
 * Les textes par défaut sont en français : les traduire si besoin.
 * `footerBadges` : uniquement des affirmations VRAIES pour le produit.
 */
export function LoginScreen({
  action,
  hasError = false,
  brand = <Logo />,
  title = "Connexion",
  subtitle = "Accès restreint.",
  passwordLabel = "Mot de passe",
  submitLabel = "Entrer",
  errorMessage = "Mot de passe incorrect.",
  eyebrow,
  headline,
  features = [],
  footerBadges = [],
  copyright = `© ${new Date().getFullYear()} Nom de l'entreprise | Tous droits réservés`,
}: {
  action: (formData: FormData) => void | Promise<void>;
  hasError?: boolean;
  brand?: ReactNode;
  title?: string;
  subtitle?: string;
  passwordLabel?: string;
  submitLabel?: string;
  errorMessage?: string;
  eyebrow?: string;
  headline: string;
  features?: { icon: LucideIcon; title: string; text: string }[];
  footerBadges?: string[];
  copyright?: string;
}) {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          {brand}
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{title}</h1>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Lock className="size-3.5" />
              {subtitle}
            </p>

            <form action={action} className="mt-8 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">{passwordLabel}</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoFocus
                  aria-invalid={hasError ? true : undefined}
                  aria-describedby={hasError ? "password-error" : undefined}
                />
                {hasError && (
                  <p id="password-error" className="text-sm text-destructive">
                    {errorMessage}
                  </p>
                )}
              </div>
              <Button type="submit" size="lg" className="w-full">
                {submitLabel}
                <ArrowRight />
              </Button>
            </form>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">{copyright}</p>
      </div>

      <aside className="m-3 hidden flex-col justify-between rounded-2xl bg-panel p-10 text-panel-foreground lg:flex">
        <p className="text-sm text-panel-muted">{eyebrow}</p>

        <div>
          <p className="max-w-md text-3xl leading-tight font-semibold tracking-tight">{headline}</p>
          {features.length > 0 && (
            <ul className="mt-10 flex flex-col divide-y divide-panel-border border-y border-panel-border">
              {features.map((f) => (
                <li key={f.title} className="flex items-start gap-4 py-5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <f.icon className="size-4" />
                  </span>
                  <div>
                    <p className="font-medium">{f.title}</p>
                    <p className="mt-1 text-sm text-panel-muted">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className="flex items-center gap-5 text-xs text-panel-muted">
          {footerBadges.map((b) => (
            <li key={b} className="flex items-center gap-1.5">
              <Check className="size-3.5 text-panel-foreground" /> {b}
            </li>
          ))}
        </ul>
      </aside>
    </main>
  );
}
