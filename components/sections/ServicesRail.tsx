import Link from "next/link";
import { HorizontalRail } from "@/components/animations/HorizontalRail";
import { PointerGlow } from "@/components/animations/PointerGlow";
import { pages } from "@/lib/content";
import { pagePath } from "@/lib/routes";

export function ServicesRail() {
  return (
    <HorizontalRail>
      {pages.filter((page) => page.kind === "service").map((page) => (
        <PointerGlow key={page.slug} className="shrink-0 md:h-[60vh] md:w-[30rem]">
          <Link href={pagePath(page.slug)} className="flex h-full min-h-64 flex-col justify-end p-8">
            <h2 className="text-3xl font-extrabold">{page.nav}</h2>
            <p className="mt-3 max-w-sm text-white/70">{page.intro}</p>
            <span className="mt-6 text-sm font-bold text-pink">Explore service ↗</span>
          </Link>
        </PointerGlow>
      ))}
    </HorizontalRail>
  );
}
