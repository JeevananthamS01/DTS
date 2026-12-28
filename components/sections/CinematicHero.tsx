"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { officeCabins } from "@/lib/cinematicOffice";
import { CabinDemo } from "@/components/three/CabinDemo";
import { mountOffice } from "@/components/three/cinematic/OfficeScene";

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const officeRef = useRef<ReturnType<typeof mountOffice> | null>(null);

  const [cabin, setCabin] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [caption, setCaption] = useState("");
  const [inside, setInside] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [pending, setPending] = useState<{ to: number | null } | null>(null);

  const inCabin = choice !== null && choice < 4;

  const move = (i: number | null) => {
    setPending(null);
    setChoice(i);
    officeRef.current?.go(i);
  };

  const question = pending
    ? pending.to === 5
      ? "Would you like me to guide you to the main entrance?"
      : "Would you like to leave this department?"
    : cabin !== null
      ? `${caption} Would you like to explore this department or continue your visit?`
      : caption;

  const solid =
    "rounded-full bg-[#F30C5A] px-4 py-2 text-sm font-semibold text-white";

  const outline =
    "rounded-full border border-white/40 bg-black/70 px-4 py-2 text-sm font-medium text-white";

  useEffect(() => {
    const office = mountOffice(hostRef.current!, {
      names: officeCabins.map((c) => c.title),
      logoSrc: "/dts-logo.webp",
      onCabin: setCabin,
      onCaption: setCaption,
      onOpen: setSelected,
      onInside: setInside,

      onExit: () => {
        setCabin(null);
        setChoice(null);
        setPending(null);
        setInside(false);

        requestAnimationFrame(() => {
          const section = sectionRef.current;
          if (!section) return;

          const top = section.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top,
            behavior: "smooth",
          });
        });
      },

      progress: () => {
        const section = sectionRef.current;
        const host = hostRef.current;

        if (!section || !host) return 0;

        const rect = section.getBoundingClientRect();
        const distance = rect.height - host.clientHeight;

        const value = Math.min(
          1,
          Math.max(0, -rect.top / Math.max(1, distance)),
        );

        if (barRef.current) {
          barRef.current.style.width = `${value * 100}%`;
        }

        return value;
      },
    });

    officeRef.current = office;

    return () => {
      officeRef.current = null;
      office.destroy();
    };
  }, []);

  useEffect(() => {
    if (selected === null) return;

    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [selected]);

  const info = selected === null ? null : officeCabins[selected];

  return (
    <section
      ref={sectionRef}
      className="relative h-[400vh] bg-[#0d0a08] text-[#f6efe6]"
      aria-label="Dazzle Tech Solutions office walkthrough"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={hostRef} className="absolute inset-0" />

        <div
          ref={barRef}
          className="absolute left-0 top-0 h-0.5 bg-[#F30C5A]"
        />

        <div className="absolute bottom-4 left-[clamp(172px,var(--gx,50%),calc(100%-172px))] flex w-[min(336px,calc(100%-16px))] -translate-x-1/2 flex-col items-center gap-2">
          <div className="relative w-full rounded-2xl bg-[#fff3df] px-4 py-3 text-center text-sm text-[#1a120a] shadow-xl">
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#fff3df]"
            />

            <p aria-live="polite">{question}</p>
          </div>

          <nav
            aria-label="Reply to the office guide"
            className="flex flex-wrap justify-center gap-2"
          >
            {pending ? (
              <>
                <button
                  type="button"
                  onClick={() => move(pending.to)}
                  className={solid}
                >
                  Yes, please
                </button>

                <button
                  type="button"
                  onClick={() => setPending(null)}
                  className={outline}
                >
                  No, stay
                </button>
              </>
            ) : inCabin ? (
              <>
                {cabin !== null && (
                  <button
                    type="button"
                    onClick={() => setSelected(cabin)}
                    className={solid}
                  >
                    Explore {officeCabins[cabin].title}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPending({ to: null })}
                  className={outline}
                >
                  Leave department
                </button>

                <button
                  type="button"
                  onClick={() => setPending({ to: 5 })}
                  className={outline}
                >
                  Exit office
                </button>
              </>
            ) : inside ? (
              <>
                {officeCabins.map((c, i) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => move(i)}
                    className={outline}
                  >
                    {c.title}
                  </button>
                ))}

                {choice !== 4 && (
                  <button
                    type="button"
                    onClick={() => move(4)}
                    className={outline}
                  >
                    Our brand
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPending({ to: 5 })}
                  className={outline}
                >
                  Exit office
                </button>
              </>
            ) : null}
          </nav>
        </div>
      </div>

      {info && (
        <dialog
          ref={dialogRef}
          onClose={() => setSelected(null)}
          data-lenis-prevent
          aria-labelledby="cabin-title"
          className="m-auto max-h-[85%] w-[min(820px,calc(100%-32px))] overflow-y-auto rounded-2xl border-0 bg-[#211b19]/85 p-6 leading-relaxed text-[#f6efe6] shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
          style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          <h2 id="cabin-title" className="text-2xl font-bold">
            {info.title}
          </h2>

          <p className="mt-3 text-white/70">{info.description}</p>

          <CabinDemo cabin={selected!} work={info.work} />

          <div className="mt-5 flex gap-3">
            <Link
              href={info.href}
              className="rounded-full bg-[#F30C5A] px-6 py-3 font-semibold text-white"
            >
              Explore
            </Link>

            <form method="dialog">
              <button className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white/90">
                Close
              </button>
            </form>
          </div>
        </dialog>
      )}
    </section>
  );
}
