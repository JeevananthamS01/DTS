import type { Metadata } from "next";
import { GraphicDesignHero } from "@/components/sections/graphic-design/GraphicDesignHero";
import { GraphicDesignMasonry } from "@/components/sections/graphic-design/GraphicDesignMasonry";

export const metadata: Metadata = {
  title: "Graphic Design Company in Coimbatore | Dazzle Tech Solutions",
  description:
    "Explore creative graphic design projects by Dazzle Tech Solutions. Discover brand identity, logo design, packaging, posters, brochures and advertising creatives.",
  alternates: {
    canonical: "/graphic-design/",
  },
};

export default function GraphicDesignPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B0610] text-[#F7EEF4]">
      <GraphicDesignHero />
      <GraphicDesignMasonry />
    </main>
  );
}
