import {
  ChartColumn,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * Icônes de navigation référencées par NOM.
 *
 * Les props qui passent d'un Server Component (AppShell) à un Client Component
 * (SidebarNav) doivent être sérialisables : une icône Lucide est une fonction,
 * elle ne peut pas traverser cette frontière. On transmet donc une clé
 * ("dashboard") et le composant client résout l'icône ici.
 * Ajoute les icônes de ton application dans ce dictionnaire.
 */
export const NAV_ICONS = {
  dashboard: LayoutDashboard,
  projects: FolderKanban,
  reports: ChartColumn,
  team: Users,
  settings: Settings,
} satisfies Record<string, LucideIcon>;

export type NavIconName = keyof typeof NAV_ICONS;

export type NavItem = {
  key: string;
  label: string;
  href: string;
  icon: NavIconName;
  /** Petit texte à droite (compteur, numéro d'étape…). */
  badge?: string | number;
  /** Affiche une coche verte (étape terminée, tâche faite…). */
  done?: boolean;
};

export type NavSection = {
  /** Sur-titre en petites capitales (ex. « Projet en cours »). */
  title?: string;
  /** Ligne mise en avant sous le sur-titre (ex. le nom du projet). */
  subtitle?: string;
  items: NavItem[];
};

/** Navigation principale par défaut — à adapter à l'application. */
export const MAIN_NAV: NavSection = {
  items: [{ key: "dashboard", label: "Tableau de bord", href: "/", icon: "dashboard" }],
};
