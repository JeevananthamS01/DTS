import Image from "next/image";
import Link from "next/link";
import { NavLinks } from "@/components/navigation/NavLinks";

export function SiteFooter() {
  return (
    <footer className="grid gap-10 border-t border-white/10 px-6 py-16 md:grid-cols-3">
      <div>
        <Link href="/" aria-label="Dazzle Tech Solutions home">
          <Image src="/logo.png" alt="Dazzle Tech Solutions" width={190} height={58} className="h-14 w-auto object-contain" />
        </Link>
        <p className="mt-4 max-w-xs text-sm text-white/60">Connecting you to digital success.</p>
      </div>
      <div>
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wider">Our services</h2>
        <NavLinks kinds={["service"]} />
      </div>
      <div className="flex flex-col gap-3 text-sm">
        <h2 className="font-bold uppercase tracking-wider">Get in touch</h2>
        <a href="tel:+916381864001">+91 63818 64001</a>
        <a href="mailto:info@dazzletechsolutions.com">info@dazzletechsolutions.com</a>
        <p className="max-w-xs text-white/60">2nd Floor, 41, 5th St Ext, Subbana Gounder Layout, Doctor’s Colony, Gandhipuram, Coimbatore 641012.</p>
      </div>
    </footer>
  );
}
