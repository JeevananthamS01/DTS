import Link from "next/link";
import { pages } from "@/lib/content";
import { pagePath } from "@/lib/routes";

export function NavLinks({ kinds }: { kinds: string[] }) {
  return (
    <>
      {pages
        .filter((page) => kinds.includes(page.kind))
        .map((page) => (
          <Link
            key={page.slug}
            href={pagePath(page.slug)}
            className="block py-1 transition-colors hover:text-pink"
          >
            {page.nav}
          </Link>
        ))}
    </>
  );
}
