import type { Destination, TripStyle } from "@/lib/types";

export const DESTINATIONS: Record<Destination, { label: string; emoji: string; description: string }> = {
  managua_granada: {
    label: "Managua / Granada",
    emoji: "🏛️",
    description: "Colonial city & capital",
  },
  leon: {
    label: "León",
    emoji: "🎨",
    description: "University city & colonial gems",
  },
  san_juan_del_sur: {
    label: "San Juan del Sur",
    emoji: "🏄",
    description: "Pacific coast surf town",
  },
  ometepe: {
    label: "Ometepe",
    emoji: "🌋",
    description: "Twin-volcano island in Lake Nicaragua",
  },
  volcanoes_hiking: {
    label: "Volcanoes / Hiking",
    emoji: "⛰️",
    description: "Cerro Negro, Mombacho & more",
  },
};

export const TRIP_STYLES: Record<TripStyle, { label: string; emoji: string }> = {
  beach_relax:       { label: "Beach & Relax",       emoji: "🌅" },
  adventure:         { label: "Adventure",            emoji: "🧗" },
  surf:              { label: "Surf",                 emoji: "🏄" },
  family:            { label: "Family",               emoji: "👨‍👩‍👧" },
  solo_backpacking:  { label: "Solo Backpacking",     emoji: "🎒" },
  cultural:          { label: "Cultural",             emoji: "🎭" },
};
