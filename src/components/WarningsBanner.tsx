const WARNINGS = [
  {
    icon: "🚫",
    headline: "Drones are banned — confiscated at customs, no exceptions",
  },
  {
    icon: "💵",
    headline: "USD bills must be crisp — any tear or mark = refused everywhere",
  },
  {
    icon: "🛂",
    headline: "Visa rules changed Feb 2026 — check Category C for your country",
  },
  {
    icon: "🚧",
    headline: "Food confiscated at Costa Rica border — packaged items, fines apply",
  },
];

export function WarningsBanner() {
  return (
    <div className="rounded-2xl border border-amber-400/60 bg-amber-50 p-4 shadow-sm">
      <p className="mb-2 text-sm font-bold text-amber-800">🇳🇮 Nicaragua heads up</p>
      <ul className="space-y-1.5">
        {WARNINGS.map((w) => (
          <li key={w.headline} className="flex items-start gap-2 text-xs text-amber-900">
            <span className="shrink-0">{w.icon}</span>
            <span>{w.headline}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
