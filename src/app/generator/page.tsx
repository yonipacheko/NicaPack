"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import posthog from "posthog-js";
import type {
  Destination,
  TripStyle,
  TripLength,
  TravelStyle,
  SpecialNeed,
  Season,
  Accommodation,
} from "@/lib/types";
import { DESTINATIONS, TRIP_STYLES } from "@/data/destinations";

// ── Multi-select chip ──────────────────────────────────────────
function Chip({
  selected,
  onClick,
  children,
  className,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex cursor-pointer select-none items-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all active:scale-95",
        selected
          ? "border-atomic_tangerine-500 bg-atomic_tangerine-900 text-atomic_tangerine-400 shadow-md"
          : "border-peach_glow-600 bg-white text-steel_azure-500 hover:border-atomic_tangerine-700 hover:bg-peach_glow-900",
        className
      )}
    >
      {children}
      {selected && <span className="ml-auto text-atomic_tangerine-500">✓</span>}
    </button>
  );
}

// ── Single-select card ────────────────────────────────────────
function OptionCard({
  selected,
  onClick,
  emoji,
  label,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  emoji: string;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition-all active:scale-95",
        selected
          ? "border-atomic_tangerine-500 bg-atomic_tangerine-900 shadow-md"
          : "border-peach_glow-600 bg-white hover:border-atomic_tangerine-700 hover:bg-peach_glow-900"
      )}
    >
      <span className="text-xl">{emoji}</span>
      <div className="flex-1">
        <div className={cn("font-medium", selected ? "text-atomic_tangerine-400" : "text-steel_azure-500")}>
          {label}
        </div>
        {description && (
          <div className={cn("text-xs", selected ? "text-atomic_tangerine-600" : "text-baltic_blue-400")}>
            {description}
          </div>
        )}
      </div>
      {selected && <span className="shrink-0 text-atomic_tangerine-500">✓</span>}
    </button>
  );
}

// ── Step wrapper ──────────────────────────────────────────────
function Step({
  number,
  title,
  children,
  optional,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-atomic_tangerine-500 text-sm font-bold text-white">
          {number}
        </div>
        <Label className="text-base font-semibold text-steel_azure-500">
          {title}
          {optional && <span className="ml-2 text-xs font-normal text-peach_glow-400">(optional)</span>}
        </Label>
      </div>
      <div className="ml-11">{children}</div>
    </div>
  );
}

// ── Static option lists ───────────────────────────────────────

const SEASONS: { value: Season; label: string; emoji: string; description: string }[] = [
  { value: "dry",      label: "Dry season",   emoji: "🌞", description: "Nov – Apr · Hot, sunny, dusty" },
  { value: "rainy",    label: "Rainy season", emoji: "🌧️", description: "May – Oct · Lush, warm, afternoon rains" },
  { value: "not_sure", label: "Not sure yet", emoji: "❓", description: "We'll include both season essentials" },
];

const TRIP_LENGTHS: { value: TripLength; label: string; emoji: string }[] = [
  { value: "7_10_days",    label: "7–10 days", emoji: "🗓️" },
  { value: "2_weeks",      label: "2 weeks",   emoji: "📅" },
  { value: "3_plus_weeks", label: "3+ weeks",  emoji: "🌍" },
];

const TRAVEL_STYLES: { value: TravelStyle; label: string; emoji: string; description: string }[] = [
  { value: "carry_on_only",         label: "Carry-on only",        emoji: "🎒", description: "Light & fast — 20L bag max" },
  { value: "minimalist_backpacker", label: "Minimalist backpacker", emoji: "⚡", description: "40L pack, live simply" },
  { value: "full_suitcase",         label: "Full suitcase",        emoji: "🧳", description: "Comfort & options" },
];

const ACCOMMODATIONS: { value: Accommodation; label: string; emoji: string; description: string }[] = [
  { value: "hostel",     label: "Hostel dorms",           emoji: "🛏️", description: "Shared rooms, lockers, social vibe" },
  { value: "guesthouse", label: "Guesthouse / budget hotel", emoji: "🏨", description: "Private room, basic amenities" },
  { value: "hotel",      label: "Mid-range hotel",        emoji: "🏩", description: "Ensuite, A/C, luggage storage" },
];

const SPECIAL_NEEDS: { value: SpecialNeed; label: string; emoji: string }[] = [
  { value: "mosquito_heavy",      label: "Mosquito-heavy areas", emoji: "🦟" },
  { value: "sensitive_skin",      label: "Sensitive skin",       emoji: "🌿" },
  { value: "photography_gear",    label: "Photography gear",     emoji: "📷" },
  { value: "traveling_with_kids", label: "Traveling with kids",  emoji: "👧" },
];

function toggle<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];
}

export default function GeneratorPage() {
  const router = useRouter();

  const formStarted = useRef(false);
  const [season, setSeason]             = useState<Season | "">("");
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [tripStyle, setTripStyle]       = useState<TripStyle | "">("");
  const [tripLength, setTripLength]     = useState<TripLength | "">("");
  const [travelStyle, setTravelStyle]   = useState<TravelStyle | "">("");
  const [accommodation, setAccommodation] = useState<Accommodation | "">("");
  const [specialNeeds, setSpecialNeeds] = useState<SpecialNeed[]>([]);
  const [errors, setErrors]             = useState<string[]>([]);

  function validate() {
    const errs: string[] = [];
    if (!season)                   errs.push("Choose your travel season.");
    if (destinations.length === 0) errs.push("Select at least one destination.");
    if (!tripStyle)                errs.push("Choose your trip style.");
    if (!tripLength)               errs.push("Choose your trip length.");
    if (!travelStyle)              errs.push("Choose your packing philosophy.");
    if (!accommodation)            errs.push("Choose your accommodation type.");
    setErrors(errs);
    return errs.length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    const params = new URLSearchParams({
      season,
      destinations: destinations.join(","),
      tripStyle,
      tripLength,
      travelStyle,
      accommodation,
      specialNeeds: specialNeeds.join(","),
    });
    router.push(`/list?${params.toString()}`);
  }

  const isReady =
    season &&
    destinations.length > 0 &&
    tripStyle &&
    tripLength &&
    travelStyle &&
    accommodation;

  return (
    <div className="flex min-h-screen flex-col bg-beige-900">
      <Header />

      <main className="flex-1 px-4 py-8">
        <div className="mx-auto max-w-2xl">
          {/* Page heading */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-extrabold text-steel_azure-500 sm:text-3xl">
              Build your packing list 🧳
            </h1>
            <p className="mt-2 text-sm text-baltic_blue-400">
              Answer a few questions — we'll handle the rest.
            </p>
          </div>

          <div className="space-y-8 rounded-2xl border border-peach_glow-600 bg-white p-6 shadow-sm sm:p-8">

            {/* ── Q1: Season ── */}
            <Step number={1} title="When are you going?">
              <div className="space-y-2">
                {SEASONS.map((s) => (
                  <OptionCard
                    key={s.value}
                    selected={season === s.value}
                    onClick={() => {
                      if (!formStarted.current) {
                        formStarted.current = true;
                        posthog.capture("form_started");
                      }
                      setSeason(s.value);
                    }}
                    emoji={s.emoji}
                    label={s.label}
                    description={s.description}
                  />
                ))}
              </div>
            </Step>

            {/* ── Q2: Destinations ── */}
            <Step number={2} title="Where are you going? (pick all that apply)">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(Object.entries(DESTINATIONS) as [Destination, typeof DESTINATIONS[Destination]][]).map(
                  ([key, dest]) => (
                    <Chip
                      key={key}
                      selected={destinations.includes(key)}
                      onClick={() => setDestinations(toggle(destinations, key))}
                    >
                      <span className="text-base">{dest.emoji}</span>
                      <span>{dest.label}</span>
                    </Chip>
                  )
                )}
              </div>
            </Step>

            {/* ── Q3: Trip style ── */}
            <Step number={3} title="What's your trip style?">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(Object.entries(TRIP_STYLES) as [TripStyle, typeof TRIP_STYLES[TripStyle]][]).map(
                  ([key, style]) => (
                    <Chip
                      key={key}
                      selected={tripStyle === key}
                      onClick={() => setTripStyle(key)}
                    >
                      <span className="text-base">{style.emoji}</span>
                      <span>{style.label}</span>
                    </Chip>
                  )
                )}
              </div>
            </Step>

            {/* ── Q4: Trip length ── */}
            <Step number={4} title="How long is your trip?">
              <div className="grid grid-cols-3 gap-2">
                {TRIP_LENGTHS.map((tl) => (
                  <Chip
                    key={tl.value}
                    selected={tripLength === tl.value}
                    onClick={() => setTripLength(tl.value)}
                  >
                    <span className="text-base">{tl.emoji}</span>
                    <span>{tl.label}</span>
                  </Chip>
                ))}
              </div>
            </Step>

            {/* ── Q5: Travel style ── */}
            <Step number={5} title="What's your packing philosophy?">
              <div className="space-y-2">
                {TRAVEL_STYLES.map((ts) => (
                  <OptionCard
                    key={ts.value}
                    selected={travelStyle === ts.value}
                    onClick={() => setTravelStyle(ts.value)}
                    emoji={ts.emoji}
                    label={ts.label}
                    description={ts.description}
                  />
                ))}
              </div>
            </Step>

            {/* ── Q6: Accommodation ── */}
            <Step number={6} title="Where will you be staying?">
              <div className="space-y-2">
                {ACCOMMODATIONS.map((a) => (
                  <OptionCard
                    key={a.value}
                    selected={accommodation === a.value}
                    onClick={() => setAccommodation(a.value)}
                    emoji={a.emoji}
                    label={a.label}
                    description={a.description}
                  />
                ))}
              </div>
            </Step>

            {/* ── Q7: Special needs ── */}
            <Step number={7} title="Any special considerations?" optional>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SPECIAL_NEEDS.map((sn) => (
                  <Chip
                    key={sn.value}
                    selected={specialNeeds.includes(sn.value)}
                    onClick={() => setSpecialNeeds(toggle(specialNeeds, sn.value))}
                  >
                    <span className="text-base">{sn.emoji}</span>
                    <span>{sn.label}</span>
                  </Chip>
                ))}
              </div>
            </Step>

            {/* ── Errors ── */}
            {errors.length > 0 && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                <ul className="space-y-1 text-sm text-red-600">
                  {errors.map((e) => (
                    <li key={e}>• {e}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* ── Submit ── */}
            <Button
              onClick={handleSubmit}
              disabled={!isReady}
              size="lg"
              className={cn(
                "h-14 w-full rounded-2xl text-base font-bold transition-all active:scale-95",
                isReady
                  ? "bg-atomic_tangerine-500 text-white shadow-lg shadow-atomic_tangerine-500/30 hover:bg-atomic_tangerine-400"
                  : "cursor-not-allowed bg-peach_glow-600 text-peach_glow-400"
              )}
            >
              {isReady ? "Generate My Packing List →" : "Fill in your trip details above"}
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
