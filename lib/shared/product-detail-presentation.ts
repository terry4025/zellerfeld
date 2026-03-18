import type { ProductDetail } from "@/lib/server/types";

type ProductLike = Pick<ProductDetail, "accentColors" | "categories" | "status" | "badge" | "name" | "creator">;

type CategoryPreset = {
  designHeading: string;
  designBody: string;
  materialNote: string;
  bestUse: string;
  intro: string;
};

export type ProductDetailPresentation = {
  intro: string;
  designHeading: string;
  designBody: string;
  materialNote: string;
  bestUse: string;
  paletteStory: string;
  releaseNote: string;
  dropListTitle: string;
  dropListBody: string;
};

const categoryPresets: Record<string, CategoryPreset> = {
  sneakers: {
    designHeading: "Fast lines, open structure, zero excess.",
    designBody:
      "The silhouette stays athletic without leaning on nostalgia. It reads as a printed object first, with breathable cut-through geometry and enough structure to keep the stance sharp from every angle.",
    materialNote: "Printed lattice shell with a supportive underfoot feel and a lighter visual top line.",
    bestUse: "Daily rotation, long city walks, and styling that benefits from a sculpted technical profile.",
    intro:
      "Built for movement-first wear, this pair keeps the profile lightweight, breathable, and confidently futuristic.",
  },
  casuals: {
    designHeading: "A calmer shape with enough attitude to hold a full look.",
    designBody:
      "This pair leans into ease instead of performance theater. The form is clean, rounded, and visually soft, which lets the printed texture do the work without overcomplicating the silhouette.",
    materialNote: "Single-piece printed body with a smooth visual flow and enough texture to keep it tactile up close.",
    bestUse: "Everyday city wear, relaxed tailoring, and outfits that need one strong shape instead of loud branding.",
    intro:
      "It is designed to feel easy from the first glance, with a cleaner volume that still reads unmistakably printed.",
  },
  boots: {
    designHeading: "Heavier presence, still unmistakably printed.",
    designBody:
      "The shape borrows the visual confidence of a boot while keeping the surface porous and modern. That contrast is what makes it feel new rather than rugged-for-show.",
    materialNote: "Dense-looking printed shell with deeper shadowing, structured volume, and a sturdy visual base.",
    bestUse: "Cool-weather rotation, darker outfits, and days when you want the footwear to anchor the whole look.",
    intro:
      "This is the more grounded, weightier expression of printed footwear, built to hold attention without feeling bulky.",
  },
  "slides-mules": {
    designHeading: "Easy on, sculptural from every angle.",
    designBody:
      "The open format keeps the pair relaxed, but the printed geometry makes it feel intentional rather than casual by default. It is meant to look designed even when the wear feels effortless.",
    materialNote: "Open printed shell with airy cut-through sections and a soft-edged surface character.",
    bestUse: "Warm-weather wear, indoor-outdoor transitions, and outfits that benefit from a softer sculptural base.",
    intro:
      "The shape keeps things simple on foot, then adds interest through volume, texture, and open printed geometry.",
  },
  collectibles: {
    designHeading: "Less utility object, more conversation piece.",
    designBody:
      "This category leans into experimentation. The silhouette is built to read as a designed artifact first, with the printed structure doing as much storytelling as the overall form.",
    materialNote: "Expressive printed shell with a more directional silhouette and stronger shadow-play across the surface.",
    bestUse: "Statement styling, special rotations, and collectors who want the pair to lead the look.",
    intro:
      "It is shaped for people who want the object quality of the shoe to be as memorable as the outfit around it.",
  },
  barefoots: {
    designHeading: "Natural-foot movement, rendered in a more expressive shell.",
    designBody:
      "The profile keeps the stance close to the ground and lets the printed structure open up around the foot. It feels more natural in proportion while still carrying a strong visual signature.",
    materialNote: "Printed shell tuned toward flexibility, airflow, and a closer-to-foot overall profile.",
    bestUse: "Everyday movement, lighter travel packing, and wearers who prefer a more natural visual stance.",
    intro:
      "This pair keeps the footprint more natural while still delivering the airy, future-facing character of printed footwear.",
  },
  default: {
    designHeading: "A sculpted silhouette with a visibly printed point of view.",
    designBody:
      "The shape stays clean and object-led, with enough openness in the structure to keep the pair feeling light rather than ornamental.",
    materialNote: "Printed shell with breathable openings, soft edges, and a consistent one-piece visual language.",
    bestUse: "General rotation wear and outfits that benefit from a stronger sculptural finish.",
    intro:
      "It gives the silhouette enough presence to stand out while keeping the overall feel light, clean, and wearable.",
  },
};

const categoryFallbackPalettes: Record<string, string[]> = {
  sneakers: ["#d9dde3", "#8f9aab", "#4d5968", "#1b2129"],
  casuals: ["#ddd8d1", "#b6a18e", "#7a6658", "#2f2722"],
  boots: ["#d7d8db", "#8e939a", "#494f57", "#13161c"],
  "slides-mules": ["#e7dfd6", "#c9b39f", "#8f715d", "#43342a"],
  collectibles: ["#ddd6e3", "#a998b7", "#65566f", "#241f29"],
  barefoots: ["#ebe3d5", "#c7a987", "#87684d", "#35271f"],
  default: ["#ddd7d1", "#b8a592", "#7a6657", "#2e2621"],
};

function getPrimaryCategory(product: Pick<ProductLike, "categories">) {
  return product.categories[0]?.slug ?? "default";
}

function hexToRgb(hex: string) {
  const normalized = hex.replace("#", "");
  const value = normalized.length === 3
    ? normalized.split("").map((char) => char + char).join("")
    : normalized;

  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);

  return { red, green, blue };
}

function getPaletteMood(hex: string) {
  const { red, green, blue } = hexToRgb(hex);
  const spread = Math.max(red, green, blue) - Math.min(red, green, blue);

  if (spread < 28) {
    return "a clean monochrome balance";
  }

  if (blue >= red && blue >= green) {
    return "a cooler, steel-toned balance";
  }

  if (green >= red && green >= blue) {
    return "an earthy, olive-led balance";
  }

  return "a warmer, studio-lit balance";
}

function getPaletteAnchor(palette: string[]) {
  return palette.reduce(
    (best, color) => {
      const { red, green, blue } = hexToRgb(color);
      const spread = Math.max(red, green, blue) - Math.min(red, green, blue);

      if (spread > best.spread) {
        return { color, spread };
      }

      return best;
    },
    { color: palette[0] ?? "#d9d9d9", spread: -1 },
  ).color;
}

function getStatusSentence(product: Pick<ProductLike, "status" | "badge" | "name">) {
  if (product.status === "SOLD_OUT") {
    return `${product.name} moved quickly and is currently off the shelf, which makes the waitlist the best place to catch the next opening.`;
  }

  if (product.status === "COMING_SOON") {
    return `${product.name} is lined up for its next release window, so joining the list keeps you close to the first announcement.`;
  }

  if (product.badge) {
    return `${product.badge} gives this release an extra point of character without changing the clean one-piece feel.`;
  }

  return `${product.name} stays focused on shape, comfort, and visual clarity instead of adding unnecessary noise.`;
}

export function getDisplayPalette(product: Pick<ProductLike, "accentColors" | "categories">) {
  if (product.accentColors.length >= 3) {
    return product.accentColors.slice(0, 4);
  }

  return categoryFallbackPalettes[getPrimaryCategory(product)] ?? categoryFallbackPalettes.default;
}

export function getProductDetailPresentation(
  product: Pick<ProductLike, "accentColors" | "categories" | "status" | "badge" | "name" | "creator">,
  palette: string[],
): ProductDetailPresentation {
  const primaryCategory = getPrimaryCategory(product);
  const preset = categoryPresets[primaryCategory] ?? categoryPresets.default;
  const categoryName = product.categories[0]?.name?.toLowerCase() ?? "printed footwear";
  const paletteMood = getPaletteMood(getPaletteAnchor(palette));

  return {
    intro: `${preset.intro} ${product.name} keeps the energy of ${categoryName} grounded in one continuous printed form.`,
    designHeading: preset.designHeading,
    designBody: preset.designBody,
    materialNote: preset.materialNote,
    bestUse: preset.bestUse,
    paletteStory: `The palette stays close to the photographed pair, using ${paletteMood} so the detail view feels tied to the actual object rather than a generic storefront swatch set.`,
    releaseNote: `${product.name} carries ${product.creator.name}'s perspective into a tighter, more tactile product story. ${getStatusSentence(product)}`,
    dropListTitle: `Get the next ${product.name} update first.`,
    dropListBody: `Join the list for release timing, color updates, and creator-led news tied to ${product.name}. It is the simplest way to stay close without having to keep checking back manually.`,
  };
}
