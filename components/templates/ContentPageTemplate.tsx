import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Words } from "@/components/animations/Words";
import { PointerGlow } from "@/components/animations/PointerGlow";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Hero3D } from "@/components/three/Hero3D";
import type { Page } from "@/lib/content";
import { siteRoutes } from "@/lib/routes";

export function ContentPageTemplate({ page }: { page: Page }) {
  const isPortfolio = page.kind === "portfolio";
  const isContact = page.kind === "contact";
  const isBlog = page.kind === "blog";

  return (
    <>
      <section className="relative flex min-h-[68svh] items-center px-6 pb-16 pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-35" aria-hidden="true">
          <Hero3D />
        </div>
        <div className="relative z-10 max-w-4xl">
          <Words key={page.slug} text={page.title} className="text-4xl font-extrabold leading-tight md:text-6xl" />
          <Reveal><p className="mt-6 max-w-2xl text-lg text-white/70">{page.intro}</p></Reveal>
        </div>
      </section>

      <section className={`mx-auto grid max-w-6xl gap-5 px-6 py-16 ${isPortfolio ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {page.items.map((item, index) => (
          <Reveal key={`${page.slug}-${item.title}`} delay={(index % 3) * 0.08}>
            <PointerGlow className="h-full">
              {isPortfolio && (
                <div className="portfolio-placeholder aspect-[4/5]" aria-label="Portfolio image placeholder">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
              <div className="p-7">
                <h2 className="text-lg font-bold">{item.title}</h2>
                {item.description && <p className="mt-3 text-sm leading-7 text-white/70">{item.description}</p>}
              </div>
            </PointerGlow>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-xl px-6 py-20">
        {isContact ? (
          <Reveal>
            <h2 className="mb-8 text-3xl font-extrabold">Send us an enquiry</h2>
            <EnquiryForm />
          </Reveal>
        ) : (
          <Reveal className="text-center">
            <h2 className="mb-8 text-3xl font-extrabold">{isBlog ? "Have a project in mind?" : "Ready when you are"}</h2>
            <Link href={siteRoutes.contact} className="btn">Start your project</Link>
          </Reveal>
        )}
      </section>
    </>
  );
}
