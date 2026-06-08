"use client";

import { useEffect, useMemo, useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WarningsBanner } from "@/components/WarningsBanner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { generatePackingList } from "@/data/packingRules";
import type { TripConfig, PackingCategory } from "@/lib/types";
import type { Destination, TripStyle, TripLength, TravelStyle, SpecialNeed, Season, Accommodation } from "@/lib/types";
import posthog from "posthog-js";

// ── Parse search params into TripConfig ──────────────────────
function parseConfig(params: URLSearchParams): TripConfig | null {
  const season        = params.get("season") as Season;
  const destRaw       = params.get("destinations") ?? "";
  const tripStyle     = params.get("tripStyle") as TripStyle;
  const tripLength    = params.get("tripLength") as TripLength;
  const travelStyle   = params.get("travelStyle") as TravelStyle;
  const accommodation = params.get("accommodation") as Accommodation;
  const specialRaw    = params.get("specialNeeds") ?? "";

  if (!season || !destRaw || !tripStyle || !tripLength || !travelStyle || !accommodation) return null;

  return {
    season,
    destinations: destRaw.split(",").filter(Boolean) as Destination[],
    tripStyle,
    tripLength,
    travelStyle,
    accommodation,
    specialNeeds: specialRaw.split(",").filter(Boolean) as SpecialNeed[],
  };
}

const STORAGE_KEY = "nicapack_checked";

function loadChecked(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function saveChecked(data: Record<string, boolean>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ── Category card ─────────────────────────────────────────────
function CategoryCard({
  category,
  checked,
  panicMode,
  onToggle,
}: {
  category: PackingCategory;
  checked: Record<string, boolean>;
  panicMode: boolean;
  onToggle: (id: string) => void;
}) {
  const items = panicMode ? category.items.filter((i) => i.essential) : category.items;
  if (items.length === 0) return null;

  const done  = items.filter((i) => checked[i.id]).length;
  const total = items.length;

  return (
    <div className="overflow-hidden rounded-2xl border border-peach_glow-600 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between bg-beige-800 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{category.emoji}</span>
          <h3 className="font-bold text-steel_azure-500">{category.title}</h3>
        </div>
        <Badge
          className={cn(
            "text-xs",
            done === total
              ? "bg-green-100 text-green-700"
              : "bg-peach_glow-800 text-peach_glow-300"
          )}
        >
          {done}/{total}
        </Badge>
      </div>

      {/* Items */}
      <ul className="divide-y divide-peach_glow-800">
        {items.map((item) => {
          const isChecked = !!checked[item.id];
          return (
            <li
              key={item.id}
              className={cn(
                "flex cursor-pointer items-start gap-3 px-5 py-3 transition-colors hover:bg-beige-900",
                isChecked && "bg-green-50"
              )}
              onClick={() => onToggle(item.id)}
            >
              <Checkbox
                checked={isChecked}
                onCheckedChange={() => onToggle(item.id)}
                className="mt-0.5 shrink-0 border-peach_glow-500 data-[state=checked]:border-green-500 data-[state=checked]:bg-green-500"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isChecked
                        ? "text-peach_glow-400 line-through"
                        : "text-steel_azure-500"
                    )}
                  >
                    {item.name}
                  </span>
                  {item.essential && !isChecked && (
                    <Badge className="bg-atomic_tangerine-900 px-1.5 py-0 text-[10px] text-atomic_tangerine-500">
                      essential
                    </Badge>
                  )}
                  {item.quantity && item.quantity > 1 && (
                    <Badge className="bg-steel_azure-900 px-1.5 py-0 text-[10px] text-steel_azure-700">
                      ×{item.quantity}
                    </Badge>
                  )}
                </div>
                {item.note && (
                  <p className="mt-0.5 text-xs text-baltic_blue-400">{item.note}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ── Export helpers ────────────────────────────────────────────
function toMarkdown(categories: PackingCategory[], checked: Record<string, boolean>): string {
  const lines = ["# 🇳🇮 NicaPack — Nicaragua Packing List\n"];
  for (const cat of categories) {
    lines.push(`\n## ${cat.emoji} ${cat.title}\n`);
    for (const item of cat.items) {
      const tick = checked[item.id] ? "[x]" : "[ ]";
      const note = item.note ? ` _(${item.note})_` : "";
      lines.push(`- ${tick} ${item.name}${note}`);
    }
  }
  lines.push("\n\n_Generated by NicaPack — nicapack.app_");
  return lines.join("\n");
}

// ── Panic mode overlay text ───────────────────────────────────
function PanicBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border-2 border-red-400 bg-red-50 px-5 py-4 text-center">
      
      <div className="mt-1 text-lg font-bold text-red-700">Panic Mode is ON</div>
      <button
        onClick={onDismiss}
        className="mt-3 rounded-full bg-red-100 px-4 py-1.5 text-xs font-medium text-red-700 hover:bg-red-200"
      >
        Show full list
      </button>
    </div>
  );
}

function ListPageInner() {
  const params     = useSearchParams();
  const config     = useMemo(() => parseConfig(params), [params]);
  const categories = useMemo(() => (config ? generatePackingList(config) : []), [config]);

  const [checked, setChecked]     = useState<Record<string, boolean>>({});
  const [panicMode, setPanicMode] = useState(false);
  const [copied, setCopied]       = useState(false);

  const tracked = useRef(false);

  useEffect(() => {
    setChecked(loadChecked());
  }, []);

  useEffect(() => {
    if (config && categories.length > 0 && !tracked.current) {
      tracked.current = true;
      posthog.capture("list_generated", {
        season: config.season,
        destinations: config.destinations,
        tripStyle: config.tripStyle,
      });
    }
  }, [config, categories]);

  if (!config) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="text-5xl">🤔</div>
        <h2 className="text-xl font-bold text-steel_azure-500">No trip found</h2>
        <p className="text-sm text-baltic_blue-400">Start by building your packing list.</p>
        <Button asChild className="bg-atomic_tangerine-500 text-white hover:bg-atomic_tangerine-400">
          <Link href="/generator">Build My List →</Link>
        </Button>
      </div>
    );
  }

  const allItems    = categories.flatMap((c) => c.items);
  const totalItems  = allItems.length;
  const doneItems   = allItems.filter((i) => checked[i.id]).length;
  const progressPct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
  const allDone     = doneItems === totalItems && totalItems > 0;

  function toggle(id: string) {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveChecked(next);
      return next;
    });
  }

  function resetChecks() {
    setChecked({});
    saveChecked({});
  }

  function copyMarkdown() {
    const md = toMarkdown(categories, checked);
    navigator.clipboard.writeText(md).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const tripLabelMap: Record<string, string> = {
    beach_relax: "Beach & Relax", adventure: "Adventure", surf: "Surf",
    family: "Family", solo_backpacking: "Solo Backpacking", cultural: "Cultural",
    "7_10_days": "7–10 days", "2_weeks": "2 weeks", "3_plus_weeks": "3+ weeks",
    carry_on_only: "Carry-on only", full_suitcase: "Full suitcase", minimalist_backpacker: "Minimalist backpacker",
    dry: "🌞 Dry season", rainy: "🌧️ Rainy season", not_sure: "❓ Season TBD",
    hostel: "🛏️ Hostel", guesthouse: "🏨 Guesthouse", hotel: "🏩 Hotel",
  };

  return (
    <div className="flex min-h-screen flex-col bg-beige-900">
      <Header />

      <main className="flex-1 px-4 py-6">
        <div className="mx-auto max-w-2xl space-y-6">

          {/* ── Trip summary strip ── */}
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-steel_azure-900 text-steel_azure-600 text-xs">
              {tripLabelMap[config.tripStyle] ?? config.tripStyle}
            </Badge>
            <Badge className="bg-steel_azure-900 text-steel_azure-600 text-xs">
              {tripLabelMap[config.tripLength] ?? config.tripLength}
            </Badge>
            <Badge className="bg-steel_azure-900 text-steel_azure-600 text-xs">
              {tripLabelMap[config.travelStyle] ?? config.travelStyle}
            </Badge>
            <Badge className="bg-peach_glow-800 text-peach_glow-300 text-xs">
              {tripLabelMap[config.season] ?? config.season}
            </Badge>
            <Badge className="bg-peach_glow-800 text-peach_glow-300 text-xs">
              {tripLabelMap[config.accommodation] ?? config.accommodation}
            </Badge>
          </div>

          {/* ── Nicaragua warnings ── */}
          <WarningsBanner />

          {/* ── Progress bar ── */}
          <div className="rounded-2xl border border-peach_glow-600 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-steel_azure-500">
                {allDone ? "🎉 All packed!" : `${doneItems} of ${totalItems} items packed`}
              </span>
              <span className="font-bold text-atomic_tangerine-500">{progressPct}%</span>
            </div>
            <Progress
              value={progressPct}
              className="mt-2 h-3 bg-peach_glow-800 [&>div]:bg-atomic_tangerine-500"
            />
            {allDone && (
              <p className="mt-3 text-center text-sm font-medium text-green-600">
                You're ready for Nicaragua! 🇳🇮 Safe travels!
              </p>
            )}
          </div>

          {/* ── Panic Mode ── */}
          {panicMode ? (
            <PanicBanner onDismiss={() => setPanicMode(false)} />
          ) : (
            <button
              onClick={() => setPanicMode(true)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-red-300 bg-red-50 py-4 text-sm font-bold text-red-600 transition-all hover:border-red-400 hover:bg-red-100 active:scale-95"
            >
              
              <span className="mt-1 text-lg font-bold text-red-700" >Panic Mode</span>
            </button>
          )}

          {/* ── Categories ── */}
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              checked={checked}
              panicMode={panicMode}
              onToggle={toggle}
            />
          ))}

          <Separator className="bg-peach_glow-600" />

          {/* ── Action bar ── */}
          <div className="rounded-2xl border border-peach_glow-600 bg-white p-5 shadow-sm">
            <h3 className="mb-4 font-bold text-steel_azure-500">Export & Actions</h3>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={copyMarkdown}
                variant="outline"
                className="flex-1 border-steel_azure-800 text-steel_azure-500 hover:bg-steel_azure-900"
              >
                {copied ? "✓ Copied!" : "📋 Copy as Markdown"}
              </Button>
              <Button
                onClick={() => window.print()}
                variant="outline"
                className="flex-1 border-steel_azure-800 text-steel_azure-500 hover:bg-steel_azure-900"
              >
                🖨️ Print
              </Button>
              <Button
                onClick={resetChecks}
                variant="outline"
                className="flex-1 border-peach_glow-500 text-peach_glow-300 hover:bg-peach_glow-900"
              >
                ↺ Reset checks
              </Button>
              <Button
                asChild
                className="flex-1 bg-atomic_tangerine-500 text-white hover:bg-atomic_tangerine-400"
              >
                <Link href="/generator">↺ Regenerate</Link>
              </Button>
            </div>
          </div>

          {/* ── Share link ── */}
          <div className="rounded-2xl border border-peach_glow-600 bg-peach_glow-900 p-4">
            <p className="text-xs text-baltic_blue-400">
              <strong className="text-steel_azure-500">Share this list:</strong>{" "}
              copy the URL — it contains your full trip configuration.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ListPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-beige-900">
          <div className="text-center">
            <div className="text-4xl">🧳</div>
            <p className="mt-2 text-sm text-baltic_blue-400">Building your list…</p>
          </div>
        </div>
      }
    >
      <ListPageInner />
    </Suspense>
  );
}
