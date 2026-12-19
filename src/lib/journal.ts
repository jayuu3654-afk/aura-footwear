export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  coverImage: string;
  body: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "aerocore-carbon-rebound-science",
    title: "Inside AeroCore: Why Carbon-Tuned Foam Changes Every Mile",
    excerpt:
      "How dual-density nitrogen chambers reduce landing fatigue while returning up to 87% energy on toe-off.",
    category: "Engineering",
    readTime: "4 min read",
    date: "Dec 12, 2026",
    coverImage: "/media/stills/macro-mid.webp",
    body: [
      "Traditional EVA midsoles compress well on day one but rapidly lose resilience after 150 kilometers of urban pavement. At AURA, we designed AeroCore around a dual-density nitrogen chamber that distributes impact force evenly across the entire heel bevel.",
      "Paired with a tuned internal carbon stability wing, the transition from heel strike to forefoot push-off feels quiet, controlled, and noticeably springier—whether you are running a 10K tempo session or crossing airport terminals.",
      "Every gram matters too. By eliminating unnecessary glue layers and heat-welding the 3D monofilament upper directly onto the chassis, the Arctic Glide reaches a remarkable 198 grams in UK 8.",
    ],
  },
  {
    slug: "minimalist-footwear-care-guide",
    title: "How to Keep Pearl Knit & Italian Suede Spotless Year-Round",
    excerpt:
      "Simple 5-minute studio care rituals to preserve breathable mesh, light knits, and brushed suede overlays.",
    category: "Care Guide",
    readTime: "3 min read",
    date: "Dec 06, 2026",
    coverImage: "/images/products/sandstone-court.webp",
    body: [
      "Engineered knit uppers thrive on gentle care. Never place luxury performance shoes in a washing machine or tumble dryer—excess heat weakens structural welds and foam elasticity.",
      "For daily dust, use a dry soft-bristle brush in one direction. For deeper marks, mix a drop of mild clear soap with cold water, lightly dab with a microfiber cloth, and let air-dry naturally away from direct sunlight.",
      "On suede silhouettes like the Sandstone Court, apply a light matte protector spray once a month and revive the nap gently with a crepe suede brush.",
    ],
  },
  {
    slug: "obsidian-vs-pearl-design-philosophy",
    title: "Obsidian vs. Pearl: Designing in Contrast",
    excerpt:
      "Why our flagship releases are sculpted simultaneously in pure pitch-black light absorption and warm alabaster tones.",
    category: "Design",
    readTime: "5 min read",
    date: "Nov 28, 2026",
    coverImage: "/images/products/crimson-apex.webp",
    body: [
      "When a shoe carries zero loud logos, every silhouette line has to earn its place. We prototype every AURA model in both pitch-black Obsidian and bright Pearl studio light before approving tooling.",
      "Obsidian reveals proportion, edge bevels, and metallic rim highlights—ideal for dramatic nocturnal minimalism. Pearl Atelier reveals weave depth, micro-ventilation geometry, and warm champagne stitching.",
      "The result is quiet footwear that pairs effortlessly with tailored trousers, technical outerwear, or race-day kits.",
    ],
  },
];
