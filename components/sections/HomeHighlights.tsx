import { Reveal } from "@/components/animations/Reveal";
import { PointerGlow } from "@/components/animations/PointerGlow";
import { homeHighlights } from "@/lib/content";

export function HomeHighlights() {
  return (
    <section className="mx-auto grid max-w-6xl gap-5 px-6 py-24 md:grid-cols-2">
      {homeHighlights.map((item, index) => (
        <Reveal key={item.title} delay={index * 0.08}>
          <PointerGlow className="h-full p-8">
            <h2 className="text-xl">{item.title}</h2>
            <p className="mt-3 text-white/70">{item.description}</p>
          </PointerGlow>
        </Reveal>
      ))}
    </section>
  );
}
