import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const GALLERY = [
  {
    title: "Crimson Apex",
    caption: "Oxblood & Obsidian · Dark Studio Drop",
    img: "/images/products/crimson-apex.webp",
    href: "/products/aura-crimson-apex",
    span: "md:col-span-2",
  },
  {
    title: "Sandstone Court",
    caption: "Italian Suede & Ivory Leather",
    img: "/images/products/sandstone-court.webp",
    href: "/products/aura-sandstone-court",
    span: "",
  },
  {
    title: "Arctic Glide",
    caption: "Frost Chamber Marathon Edition",
    img: "/images/products/arctic-glide.webp",
    href: "/products/aura-arctic-glide",
    span: "",
  },
  {
    title: "Obsidian Zero One",
    caption: "Flagship Stealth Profile",
    img: "/media/stills/obsidian-profile.webp",
    href: "/products/aura-zero-one",
    span: "md:col-span-2",
  },
  {
    title: "Olive Terra",
    caption: "All-Weather Architectural Trail",
    img: "/images/products/olive-terra.webp",
    href: "/products/aura-olive-terra",
    span: "md:col-span-2",
  },
  {
    title: "Cobalt Pulse",
    caption: "Electric Knit Sprint Trainer",
    img: "/images/products/cobalt-pulse.webp",
    href: "/products/aura-cobalt-pulse",
    span: "",
  },
  {
    title: "Pearl Atelier",
    caption: "Champagne Gold Detail",
    img: "/media/stills/pearl-hero.webp",
    href: "/products/aura-pearl-pro",
    span: "",
  },
  {
    title: "Macro Chamber",
    caption: "Kinetic X · Sculpted AeroCore",
    img: "/media/stills/macro-mid.webp",
    href: "/products/aura-kinetic-x",
    span: "md:col-span-2",
  },
];

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 md:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">
        Editorial
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.035em] text-[#1d1d1f] sm:text-5xl">
        Studio Lookbook.
      </h1>
      <p className="mt-3 max-w-xl text-base text-[#6e6e73]">
        Light, shadow, and architectural motion — select any frame to inspect and shop the edition.
      </p>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {GALLERY.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className={`group relative overflow-hidden rounded-[28px] bg-[#111113] aspect-[16/10] ${item.span}`}
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90" />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-white">
              <div>
                <p className="text-lg font-semibold tracking-tight">{item.title}</p>
                <p className="text-xs text-white/70">{item.caption}</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition group-hover:bg-white group-hover:text-black">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
