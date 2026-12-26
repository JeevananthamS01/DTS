import Image from "next/image";
import Link from "next/link";
import { NavDropdown } from "@/components/navigation/NavDropdown";
import { NavLinks } from "@/components/navigation/NavLinks";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-3 top-3 z-40 flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-ink/75 px-5 py-3 backdrop-blur-xl">
      <Link href="/" aria-label="Dazzle Tech Solutions home" className="shrink-0">
        <Image src="/logo.png" alt="Dazzle Tech Solutions" width={180} height={52} priority className="h-10 w-auto object-contain" />
      </Link>
      <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-end gap-3 text-xs font-bold sm:gap-5 sm:text-sm">
        <NavLinks kinds={["about"]} />
        <NavDropdown label="Services" kind="service" />
        <NavDropdown label="Portfolio" kind="portfolio" />
        <NavLinks kinds={["blog", "contact"]} />
      </nav>
    </header>
  );
}
