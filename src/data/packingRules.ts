  import type { PackingCategory, TripConfig } from "@/lib/types";

  // ─── Base items always included ───────────────────────────────

  const BASE_DOCUMENTS: PackingCategory = {
    id: "documents",
    title: "Documents & Money",
    emoji: "📄",
    items: [
      { id: "passport", name: "Passport (valid 6+ months)", essential: true },
      { id: "copies", name: "Passport copies (2 physical + email to yourself)", essential: true },
      { id: "travel_insurance", name: "Travel insurance documents", essential: true },
      { id: "cash_usd", name: "US Dollars cash (Nicaragua uses USD widely)", essential: true, note: "ATMs can be unreliable outside cities" },
      { id: "credit_card", name: "Credit / debit card (Visa preferred)", essential: true },
      { id: "emergency_contacts", name: "Emergency contacts written on paper" },
      { id: "accommodation_confirmation", name: "Accommodation confirmations (printed or offline)" },
      { id: "yellow_fever", name: "Yellow fever certificate (if arriving from affected countries)" },
      { id: "phone_local_sim", name: "Unlocked phone or local SIM plan" },
    ],
  };

  const BASE_TOILETRIES: PackingCategory = {
    id: "toiletries",
    title: "Toiletries & Health",
    emoji: "🧴",
    items: [
      { id: "sunscreen_50", name: "Sunscreen SPF 50+", essential: true, note: "Nicaragua sun is intense year-round" },
      { id: "insect_repellent", name: "DEET insect repellent (30–50%)", essential: true },
      { id: "hand_sanitizer", name: "Hand sanitizer" },
      { id: "toilet_paper", name: "Toilet paper / travel tissues", note: "Not always available in rural areas" },
      { id: "oral_rehydration", name: "Oral rehydration salts (ORS)", essential: true },
      { id: "antidiarrheal", name: "Antidiarrheal medication (Imodium)" },
      { id: "antihistamine", name: "Antihistamines (Benadryl)" },
      { id: "ibuprofen", name: "Ibuprofen / Paracetamol" },
      { id: "antifungal", name: "Antifungal cream", note: "Humidity causes issues" },
      { id: "bandaids", name: "Band-aids & blister pads" },
      { id: "thermometer", name: "Digital thermometer" },
      { id: "prescription", name: "Prescription medications (extra supply)" },
      { id: "toothbrush", name: "Toothbrush & toothpaste" },
      { id: "deodorant", name: "Strong deodorant" },
      { id: "shampoo", name: "Shampoo / conditioner (travel size)" },
      { id: "face_wash", name: "Face wash / moisturizer" },
    ],
  };

  const BASE_ELECTRONICS: PackingCategory = {
    id: "electronics",
    title: "Electronics",
    emoji: "🔌",
    items: [
      { id: "phone_charger", name: "Phone charger", essential: true },
      { id: "power_bank", name: "Power bank (10,000+ mAh)", essential: true, note: "Power outages are common" },
      { id: "universal_adapter", name: "US Type A/B adapter (Nicaragua uses US plugs, 120V)" },
      { id: "headphones", name: "Headphones / earbuds" },
      { id: "offline_maps", name: "Maps.me / Google Maps offline download", essential: true },
    ],
  };

  const BASE_SAFETY: PackingCategory = {
    id: "safety",
    title: "Safety & Nicaragua Tips",
    emoji: "🛡️",
    items: [
      { id: "money_belt", name: "Money belt / hidden pouch", essential: true },
      { id: "padlock", name: "TSA-approved padlock for hostel lockers" },
      { id: "whistle", name: "Personal safety whistle" },
      { id: "local_emergency", name: "Local emergency number saved: 118 (Police)", essential: true },
      { id: "embassy", name: "Your embassy contact saved offline" },
      { id: "water_purification", name: "Water purification tablets", note: "Tap water is not safe to drink" },
      { id: "reusable_bottle", name: "Reusable water bottle with filter", essential: true },
    ],
  };

  const BASE_EMERGENCY: PackingCategory = {
    id: "emergency",
    title: "Emergency Items",
    emoji: "🚨",
    items: [
      { id: "first_aid_kit", name: "Basic first aid kit", essential: true },
      { id: "emergency_cash", name: "Emergency cash stash (separate from wallet)", essential: true, note: "$100–200 USD hidden" },
      { id: "whistle_e", name: "Emergency whistle" },
      { id: "flashlight", name: "Flashlight or headlamp", note: "Power outages happen at night" },
      { id: "backup_medications", name: "7-day backup of all medications" },
      { id: "local_hospital", name: "Nearest hospital locations saved offline" },
    ],
  };

  // ─── Rule engine ──────────────────────────────────────────────

  export function generatePackingList(config: TripConfig): PackingCategory[] {
    const { destinations, specialNeeds, season, accommodation } = config;

    const clothingItems  = buildClothingItems(config);
    const activityItems  = buildActivityItems(config);

    const docs = { ...BASE_DOCUMENTS, items: [...BASE_DOCUMENTS.items] };

    // ── Toiletries ────────────────────────────────────────────
    const toiletries = { ...BASE_TOILETRIES, items: [...BASE_TOILETRIES.items] };

    if (season === "dry") {
      toiletries.items.push({
        id: "extra_sunscreen",
        name: "Extra sunscreen (dry season heat is intense)",
        essential: true,
        note: "Pack more than you think — harsh dry-season UV",
      });
    }
    if (season === "rainy" || destinations.includes("ometepe")) {
      toiletries.items.push(
        { id: "mosquito_net", name: "Portable mosquito net", essential: true },
        { id: "permethrin_spray", name: "Permethrin clothing spray" }
      );
    }
    if (specialNeeds.includes("mosquito_heavy")) {
      toiletries.items.push(
        { id: "antimalarial", name: "Antimalarial pills (consult your doctor)", essential: true, note: "Required for certain rural/jungle areas" }
      );
    }
    if (specialNeeds.includes("sensitive_skin")) {
      toiletries.items.push(
        { id: "fragrance_free", name: "Fragrance-free soap / detergent" },
        { id: "aloe_vera", name: "Aloe vera gel (for sun/heat rash)" },
        { id: "hydrocortisone", name: "1% hydrocortisone cream" },
        { id: "spf_lip", name: "SPF lip balm" }
      );
    }

    // ── Electronics ───────────────────────────────────────────
    const electronics = { ...BASE_ELECTRONICS, items: [...BASE_ELECTRONICS.items] };
    if (specialNeeds.includes("photography_gear")) {
      electronics.items.push(
        { id: "camera", name: "Camera + lens kit" },
        { id: "sd_cards", name: "Extra SD cards (multiple)" },
        { id: "camera_bag", name: "Weatherproof camera bag / rain cover" },
        { id: "lens_cloth", name: "Lens cleaning cloth" },
        { id: "portable_drive", name: "Portable hard drive for backups" },
        { id: "tripod", name: "Compact travel tripod" },
        { id: "extra_batteries", name: "Extra batteries / charger" }
      );
    }

    // ── Safety ────────────────────────────────────────────────
    const safety = { ...BASE_SAFETY, items: [...BASE_SAFETY.items] };

    if (destinations.includes("ometepe")) {
      safety.items.push({
        id: "boat_safety",
        name: "Motion sickness pills (for boat crossings)",
        note: "Lake crossings can be rough",
      });
    }

    if (accommodation === "hostel") {
      // Upgrade padlock to essential
      safety.items = safety.items.map((item) =>
        item.id === "padlock" ? { ...item, essential: true } : item
      );
      safety.items.push(
        { id: "shower_sandals", name: "Shower sandals / flip-flops for dorms", essential: true },
        { id: "sleep_sheet", name: "Lightweight sleep sheet / sleeping bag liner" },
        { id: "earplugs", name: "Earplugs" },
        { id: "eye_mask", name: "Eye mask" }
      );
    }

    const categories: PackingCategory[] = [
      docs,
      clothingItems,
      toiletries,
      electronics,
      activityItems,
      safety,
      BASE_EMERGENCY,
    ];

    return categories.filter((cat) => cat.items.length > 0);
  }

  function buildClothingItems(config: TripConfig): PackingCategory {
    const { tripStyle, tripLength, travelStyle, destinations, season, specialNeeds } = config;

    const isCarryOn      = travelStyle === "carry_on_only";
    const isMinimalist   = travelStyle === "minimalist_backpacker";
    const multiplier     = isCarryOn || isMinimalist ? 1 : tripLength === "3_plus_weeks" ? 3 : tripLength === "2_weeks" ? 2 : 1;
    const baseQty        = (base: number) => Math.max(3, Math.round(base * multiplier));

    const items = [
      { id: "tshirts", name: "Lightweight T-shirts", quantity: baseQty(4), essential: true, note: "Moisture-wicking recommended" },
      { id: "underwear", name: "Underwear (quick-dry)", quantity: baseQty(5), essential: true },
      { id: "socks", name: "Socks", quantity: baseQty(4) },
      { id: "shorts", name: "Shorts / light pants", quantity: baseQty(2), essential: true },
      { id: "light_long_pants", name: "Light long pants", quantity: 1, note: "For temples, evenings, mosquito protection" },
      { id: "sandals", name: "Comfortable sandals / flip-flops", essential: true },
      { id: "walking_shoes", name: "Closed-toe walking shoes" },
      // Rain jacket: essential in rainy season, optional otherwise
      {
        id: "light_jacket",
        name: "Light rain jacket / packable",
        essential: season === "rainy",
        note: season === "rainy" ? "Essential — daily afternoon showers" : "Rainy season May–October",
      },
      { id: "hat", name: "Wide-brim sun hat", essential: true },
      { id: "sunglasses", name: "UV-protection sunglasses", essential: true },
      { id: "swimsuit", name: "Swimsuit", quantity: 2, essential: true },
    ];

    if (season === "rainy") {
      items.push({
        id: "waterproof_sandals",
        name: "Waterproof sandals or Chacos",
        essential: true,
        note: "Flooded streets and muddy trails are common",
      });
    }

    if (tripStyle === "surf" || destinations.includes("san_juan_del_sur")) {
      items.push(
        { id: "rashguard", name: "Rash guard (UV protection)", essential: true },
        { id: "board_shorts", name: "Board shorts", quantity: 2 }
      );
    }

    if (destinations.includes("volcanoes_hiking") || tripStyle === "adventure") {
      items.push(
        { id: "hiking_boots", name: "Sturdy hiking boots / trail runners", essential: true },
        { id: "hiking_socks", name: "Merino wool hiking socks", quantity: 3 },
        { id: "gaiters", name: "Gaiters (for volcano ash / muddy trails)" },
        { id: "compression_pants", name: "Moisture-wicking compression pants" }
      );
    }

    if (specialNeeds.includes("traveling_with_kids")) {
      items.push(
        { id: "kids_swim", name: "Kids swimwear (multiple)", quantity: 3 },
        { id: "kids_hat", name: "Kids sun hat", essential: true },
        { id: "kids_shoes", name: "Kids closed-toe shoes" }
      );
    }

    return { id: "clothing", title: "Clothing", emoji: "👕", items };
  }

  function buildActivityItems(config: TripConfig): PackingCategory {
    const { tripStyle, destinations, specialNeeds, season } = config;
    const items: PackingCategory["items"] = [];

    if (tripStyle === "surf" || destinations.includes("san_juan_del_sur")) {
      items.push(
        { id: "surf_wax", name: "Surf wax / traction pad" },
        { id: "waterproof_bag", name: "Dry bag / waterproof bag", essential: true },
        { id: "surf_leash", name: "Surf leash" }
      );
    }

    // Rainy season: dry bag is essential even without surf
    if (season === "rainy" && !items.find((i) => i.id === "waterproof_bag")) {
      items.push({
        id: "dry_bag",
        name: "Dry bag / waterproof bag",
        essential: true,
        note: "Protects electronics and documents in heavy rain",
      });
    }

    if (destinations.includes("ometepe") || destinations.includes("volcanoes_hiking") || tripStyle === "adventure") {
      items.push(
        { id: "backpack_daypack", name: "30–40L daypack with rain cover", essential: true },
        { id: "trekking_poles", name: "Collapsible trekking poles" },
        { id: "headlamp", name: "Headlamp + extra batteries", essential: true },
        { id: "energy_bars", name: "High-energy trail snacks" },
        { id: "blister_kit", name: "Blister treatment kit" }
      );
    }

    if (specialNeeds.includes("traveling_with_kids")) {
      items.push(
        { id: "kids_sunscreen", name: "Kids mineral sunscreen SPF 50+", essential: true },
        { id: "kids_insect", name: "Kid-safe insect repellent (picaridin-based)", essential: true },
        { id: "kids_snacks", name: "Familiar snack foods from home" },
        { id: "kids_meds", name: "Pediatric fever reducer / antihistamine", essential: true },
        { id: "kids_entertainment", name: "Tablet / travel games for downtime" },
        { id: "baby_carrier", name: "Baby carrier / hiking carrier" }
      );
    }

    if (tripStyle === "cultural" || destinations.includes("managua_granada") || destinations.includes("leon")) {
      items.push(
        { id: "modest_clothing", name: "Modest clothing for churches/temples", note: "Cover shoulders & knees" },
        { id: "pocket_spanish", name: "Spanish phrasebook or offline translator" },
        { id: "journal", name: "Travel journal" }
      );
    }

    if (items.length === 0) {
      items.push({ id: "general_bag", name: "Daypack for daily excursions" });
    }

    return { id: "activity_gear", title: "Activity-Specific Gear", emoji: "🎒", items };
  }
