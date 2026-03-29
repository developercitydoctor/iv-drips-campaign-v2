// Signature Boosters (Myers first)
import dripMyers from "../assets/Drips/Myers-Cocktail.webp";
import dripVitaminC from "../assets/Drips/VitaminC-4000mg.webp";
import dripBCom from "../assets/Drips/B-Com-SuperBoost.webp";
import dripGlutaC from "../assets/Drips/Glua-C-MiniBoost.webp";
import dripCZinc from "../assets/Drips/C-Zinc-MiniBoost.webp";
import dripNAC from "../assets/Drips/NAC-1000mg.webp";
import dripIron from "../assets/Drips/Iron-100mg.webp";
import dripMethyleneBlue from "../assets/Drips/Methylene-Blue.webp";
// Royal & Ultimate Infusions
import dripRoyalNAD from "../assets/Drips/The-Royal-NAD+-Infusion.webp";
import dripRoyalCleanse from "../assets/Drips/The-Royal-Cleanse-Infusion.webp";
import dripRoyalParty from "../assets/Drips/The-Royal-Party-Prep-Infusion.webp";
import dripHangover from "../assets/Drips/The-Ultimate-Hangover-Recovery-Drip.webp";
import dripEnergy from "../assets/Drips/The-Ultimate-Energy-Drip.webp";
import dripImmunity from "../assets/Drips/The-Ultimate-Immunity-Drip.webp";
import dripRecovery from "../assets/Drips/The-Ultimate-Recovery-Drip.webp";
import dripSkinGlow from "../assets/Drips/The-Ultimate-Skin-Glow-Drip.webp";

/** Slugs match category `id` for filtering. A drip may appear in more than one category. */
export const dripCategories = [
  {
    id: "energy-performance",
    title: "Energy & Performance",
    subtitle:
      "For fatigue, focus, productivity, workouts & stamina",
  },
  {
    id: "immunity-defense",
    title: "Immunity & Defense",
    subtitle:
      "For illness protection, travel & recovery support",
  },
  {
    id: "hydration-hangover-recovery",
    title: "Hydration & Hangover Recovery",
    subtitle:
      "For dehydration, heat, workouts & hangover recovery",
  },
  {
    id: "beauty-skin-hair",
    title: "Beauty, Skin & Hair",
    subtitle:
      "For glow, anti-aging, skin repair & hair support",
  },
  {
    id: "detox-internal-cleanse",
    title: "Detox & Internal Cleanse",
    subtitle:
      "For liver support, toxin removal & system reset",
  },
  {
    id: "lifestyle-travel-recovery",
    title: "Lifestyle & Travel Recovery",
    subtitle:
      "For sleep, jet lag, travel fatigue & stress reset",
  },
];

export const drips = [
  // Signature Boosters (starting with Myers) – name uses " | " for line break
  {
    id: 1,
    categoryIds: ["energy-performance", "immunity-defense"],
    image: dripMyers,
    name: "Myers | Signature Booster™",
    currentPrice: "899",
    originalPrice: "1,099.00"
  },
  {
    id: 2,
    categoryIds: ["immunity-defense"],
    image: dripVitaminC,
    name: "Vitamin C | Signature Booster™",
    currentPrice: "499",
    originalPrice: "699.00"
  },
  {
    id: 3,
    categoryIds: ["energy-performance"],
    image: dripBCom,
    name: "B-Complex | Signature Booster™",
    currentPrice: "499",
    originalPrice: "699.00"
  },
  {
    id: 4,
    categoryIds: ["beauty-skin-hair"],
    image: dripGlutaC,
    name: "Gluta-C | Signature Booster™",
    currentPrice: "799",
    originalPrice: "999.00"
  },
  {
    id: 5,
    categoryIds: ["immunity-defense"],
    image: dripCZinc,
    name: "C + Zinc | Signature Booster™",
    currentPrice: "599",
    originalPrice: "799.00"
  },
  {
    id: 6,
    categoryIds: ["detox-internal-cleanse"],
    image: dripNAC,
    name: "NAC (N-Acetyl Cysteine) | Signature Booster™",
    currentPrice: "699",
    originalPrice: "899.00"
  },
  {
    id: 7,
    categoryIds: ["lifestyle-travel-recovery"],
    image: dripIron,
    name: "Iron | Signature Booster™",
    currentPrice: "799",
    originalPrice: "999.00"
  },
  {
    id: 8,
    categoryIds: ["energy-performance"],
    image: dripMethyleneBlue,
    name: "Methylene Blue | Signature Booster™",
    currentPrice: "1,299",
    originalPrice: "1,499.00"
  },
  // Royal Infusions
  {
    id: 9,
    categoryIds: ["energy-performance"],
    image: dripRoyalNAD,
    name: "The Royal | NAD+ Infusion™",
    currentPrice: "1,999",
    originalPrice: "2,499.00"
  },
  {
    id: 10,
    categoryIds: ["detox-internal-cleanse"],
    image: dripRoyalCleanse,
    name: "The Royal | Cleanse Infusion™",
    currentPrice: "1,999",
    originalPrice: "2,499.00"
  },
  {
    id: 11,
    categoryIds: ["hydration-hangover-recovery"],
    image: dripRoyalParty,
    name: "The Royal | Party Prep Infusion™",
    currentPrice: "1,999",
    originalPrice: "2,499.00"
  },
  // Ultimate Drips
  {
    id: 12,
    categoryIds: ["hydration-hangover-recovery", "lifestyle-travel-recovery"],
    image: dripHangover,
    name: "The Ultimate | Hangover Recovery Drip™",
    currentPrice: "1,399",
    originalPrice: "1,499.00"
  },
  {
    id: 13,
    categoryIds: ["energy-performance"],
    image: dripEnergy,
    name: "The Ultimate | Energy Drip™",
    currentPrice: "1,299",
    originalPrice: "1,499.00"
  },
  {
    id: 14,
    categoryIds: ["immunity-defense"],
    image: dripImmunity,
    name: "The Ultimate | Immunity Drip™",
    currentPrice: "1,299",
    originalPrice: "1,499.00"
  },
  {
    id: 15,
    categoryIds: ["hydration-hangover-recovery", "lifestyle-travel-recovery"],
    image: dripRecovery,
    name: "The Ultimate | Recovery Drip™",
    currentPrice: "1,299",
    originalPrice: "1,499.00"
  },
  {
    id: 16,
    categoryIds: ["beauty-skin-hair"],
    image: dripSkinGlow,
    name: "The Ultimate | Skin Glow Drip™",
    currentPrice: "1,299",
    originalPrice: "1,499.00"
  }
];
