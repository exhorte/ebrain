"use client";

import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type ChartPoint = {
  name: string;
  /** Valeur de la barre (ex. flux de la période). */
  bar: number;
  /** Valeur de la courbe (ex. cumul). Optionnelle. */
  line?: number;
};

// Couleurs lues dans les tokens : le graphique suit le mode sombre sans code dédié.
// Dans un thème monochrome : barres positives quasi-noires, négatives grises, courbe en accent.
const COLORS = {
  positive: "hsl(var(--chart-1))",
  negative: "hsl(var(--chart-2))",
  line: "hsl(var(--chart-3))",
  grid: "hsl(var(--border))",
  axis: "hsl(var(--muted-foreground))",
};

/**
 * Graphique barres + courbe au style du design par défaut : grille horizontale
 * seule, axes sans traits, barres arrondies en haut, ligne de référence à zéro,
 * infobulle aux couleurs du thème, légende personnalisée au-dessus.
 * À placer dans `<Card className="px-3 py-5 sm:px-5">`.
 */
export function BarLineChart({
  data,
  barLabel,
  negativeBarLabel,
  lineLabel,
  formatValue = (v) => String(v),
  locale = "fr-FR",
  unit = "",
}: {
  data: ChartPoint[];
  barLabel: string;
  /** Si fourni, ajoute à la légende l'entrée des barres négatives. */
  negativeBarLabel?: string;
  lineLabel?: string;
  /** Formatage complet d'une valeur (infobulle), ex. en euros. */
  formatValue?: (value: number) => string;
  locale?: string;
  /** Suffixe des graduations de l'axe, ex. " €". */
  unit?: string;
}) {
  const hasLine = data.some((d) => d.line != null);
  const axis = (v: number) =>
    new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(v) + unit;

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1 text-xs text-muted-foreground">
        <li className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: COLORS.positive }} />
          {barLabel}
        </li>
        {negativeBarLabel && (
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm" style={{ background: COLORS.negative }} />
            {negativeBarLabel}
          </li>
        )}
        {hasLine && lineLabel && (
          <li className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded-full" style={{ background: COLORS.line }} />
            {lineLabel}
          </li>
        )}
      </ul>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke={COLORS.grid} />
            <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} tick={{ fill: COLORS.axis }} dy={6} />
            <YAxis
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={64}
              tick={{ fill: COLORS.axis }}
              tickFormatter={(v: number) => axis(v)}
            />
            <ReferenceLine y={0} stroke={COLORS.axis} strokeOpacity={0.4} />
            <Tooltip
              formatter={(value) => formatValue(Number(value))}
              cursor={{ fill: "hsl(var(--muted))", opacity: 0.6 }}
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 8,
                fontSize: 12,
                color: "hsl(var(--popover-foreground))",
                boxShadow: "0 4px 12px rgb(0 0 0 / 0.08)",
              }}
              labelStyle={{ fontWeight: 600, marginBottom: 4 }}
            />
            <Bar dataKey="bar" name={barLabel} radius={[6, 6, 0, 0]} maxBarSize={56}>
              {data.map((d) => (
                <Cell key={d.name} fill={d.bar >= 0 ? COLORS.positive : COLORS.negative} />
              ))}
            </Bar>
            {hasLine && (
              <Line
                type="monotone"
                dataKey="line"
                name={lineLabel}
                stroke={COLORS.line}
                strokeWidth={2.5}
                dot={{ r: 4, strokeWidth: 2, fill: "hsl(var(--card))" }}
                activeDot={{ r: 5 }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
