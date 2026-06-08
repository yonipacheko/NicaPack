const facts = [
  {
    icon: "🛂",
    badge: "Changed Feb 2026",
    badgeType: "warn",
    headline: "Most nationalities now need a Category C visa",
    detail: "Apply online 7 days before arrival — the form crashes, plan ahead.",
  },
  {
    icon: "💵",
    badge: "Easy to miss",
    badgeType: "warn",
    headline: "Worn USD bills are refused everywhere",
    detail: "Any tear, fold, or mark = rejected by banks, shops, and ATMs. Bring crisp 20s and 50s.",
  },
  {
    icon: "🦟",
    badge: "Rainy season",
    badgeType: "info",
    headline: "Mosquitoes are serious — DEET is hard to find outside cities",
    detail: "Bring 30–50% DEET from home. Ometepe and the islands are the worst spots.",
  },
  {
    icon: "🛂",
    badge: "Not just arrival",
    badgeType: "warn",
    headline: "Passport must be valid 6 months past your return date",
    detail: "Not 6 months from when you arrive — 6 months beyond your entire stay.",
  },
];

export function TrustSection() {
  return (
    <section className="px-4 py-12 mx-auto max-w-4xl">
      <p className="mb-5 text-xs font-medium tracking-widest uppercase text-steel_azure-400">
        What first-timers get wrong
      </p>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        {facts.map((f) => (
          <div key={f.headline} className="flex flex-col gap-2 rounded-xl border border-peach_glow-600 bg-white p-4">
            <span className="text-2xl">{f.icon}</span>
            <span
              className={`self-start rounded px-2 py-0.5 text-xs font-medium ${
                f.badgeType === "warn"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              {f.badge}
            </span>
            <p className="text-sm font-medium leading-snug text-steel_azure-500">{f.headline}</p>
            <p className="text-xs leading-relaxed text-baltic_blue-400">{f.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
