export type Destination =
  | "managua_granada"
  | "leon"
  | "san_juan_del_sur"
  | "ometepe"
  | "volcanoes_hiking";

export type TripStyle =
  | "beach_relax"
  | "adventure"
  | "surf"
  | "family"
  | "solo_backpacking"
  | "cultural";

export type TripLength = "7_10_days" | "2_weeks" | "3_plus_weeks";

export type TravelStyle =
  | "carry_on_only"
  | "full_suitcase"
  | "minimalist_backpacker";

export type SpecialNeed =
  | "mosquito_heavy"
  | "sensitive_skin"
  | "photography_gear"
  | "traveling_with_kids";

export type Season = "dry" | "rainy" | "not_sure";

export type Accommodation = "hostel" | "guesthouse" | "hotel";

export interface TripConfig {
  season: Season;
  destinations: Destination[];
  tripStyle: TripStyle;
  tripLength: TripLength;
  travelStyle: TravelStyle;
  accommodation: Accommodation;
  specialNeeds: SpecialNeed[];
}

export interface PackingItem {
  id: string;
  name: string;
  note?: string;
  quantity?: number;
  essential?: boolean;
}

export interface PackingCategory {
  id: string;
  title: string;
  emoji: string;
  items: PackingItem[];
}
