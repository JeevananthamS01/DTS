import { NavLinks } from "@/components/navigation/NavLinks";

export function NavDropdown({
  label,
  kind,
}: {
  label: string;
  kind: string;
}) {
  return (
    <details className="group relative" name="site-navigation">
      <summary className="cursor-pointer list-none select-none">
        {label} <span aria-hidden="true">▾</span>
      </summary>
      <div className="absolute left-0 top-8 z-50 min-w-52 rounded-2xl border border-white/10 bg-panel p-4 shadow-2xl">
        <NavLinks kinds={[kind]} />
      </div>
    </details>
  );
}
