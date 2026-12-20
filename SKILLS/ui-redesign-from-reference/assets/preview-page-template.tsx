// FICHIER TEMPORAIRE — prévisualisation de la refonte avec des données fictives.
// À copier vers src/app/preview-ui/page.tsx (Next.js App Router), puis À SUPPRIMER
// avant tout commit (et supprimer .next/types + .next/dev/types, puis `next typegen`).
//
// Principe : les pages réelles récupèrent leurs données (base, API) puis rendent
// une vue présentationnelle (ex. <DashboardView items={…} />). Ici on rend ces
// mêmes vues avec des données inventées, sans base ni secret.
// Usage : /preview-ui?view=dashboard | empty | detail | form …

import type { ReactNode } from "react";
import { notFound } from "next/navigation";

// ⬇︎ Adapter : importer les vues et la coque de l'application.
// import { AppShell } from "@/components/layout/app-shell";
// import { DashboardView } from "@/components/dashboard/dashboard-view";
// import { DetailView } from "@/components/detail/detail-view";

export const dynamic = "force-dynamic";

// ⬇︎ Adapter : forme des objets métier affichés par les vues.
type Item = {
  id: string;
  name: string;
  category: string | null;
  status: "ok" | "warning" | "ko" | null;
  amount: number | null;
  updatedAt: string;
};

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();

// Données plausibles et variées : valeurs positives ET négatives, textes longs,
// champ manquant, statut absent… c'est ce qui révèle les défauts de mise en page.
const ITEMS: Item[] = [
  { id: "1", name: "Automatisation des devis", category: "Opérations", status: "warning", amount: 4987, updatedAt: daysAgo(0) },
  { id: "2", name: "Prévision des ruptures de stock et des réassorts fournisseurs", category: "Logistique", status: "ko", amount: -14796, updatedAt: daysAgo(2) },
  { id: "3", name: "Tri des tickets support", category: "Service client", status: "ok", amount: 36557, updatedAt: daysAgo(5) },
  { id: "4", name: "Rapprochement bancaire", category: null, status: null, amount: null, updatedAt: daysAgo(9) },
];

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  const { view = "dashboard" } = await searchParams;

  const views: Record<string, ReactNode> = {
    // dashboard: <AppShell activeKey="dashboard"><DashboardView items={ITEMS} /></AppShell>,
    // empty: <AppShell activeKey="dashboard"><DashboardView items={[]} /></AppShell>,
    // detail: <AppShell><DetailView item={ITEMS[0]} /></AppShell>,
    dashboard: <pre className="p-8 text-sm">{JSON.stringify(ITEMS, null, 2)}</pre>,
  };

  return views[view] ?? notFound();
}
