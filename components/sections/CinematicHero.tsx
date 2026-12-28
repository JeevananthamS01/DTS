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

  const [cabin, setCabin] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [caption, setCaption] = useState("");
  const [inside, setInside] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [pending, setPending] = useState<{ to: number | null } | null>(null);

  const officeRef = useRef<ReturnType<typeof mountOffice> | null>(null);

  const move = (i: number | null) => {
    setPending(null);
    setChoice(i);
    officeRef.current?.go(i);
  };

  const inCabin = choice !== null && choice < 4;

  const question = pending
    ? pending.to === 5
      ? "Are you sure you want to go to the main door and leave?"
      : "Are you sure you want to exit this cabin?"
    : cabin !== null
      ? `${caption} Would you like to exit this cabin, or go to the main door?`
      : caption;

  const solid =
    "rounded-full bg-[#F30C5A] px-4 py-2 text-sm font-semibold text-white";

  const outline =
    "rounded-full border border-white/40 bg-black/70 px-4 py-2 text-sm font-medium text-white";

  useEffect(() => {
    const host = hostRef.current;
    const section = sectionRef.current;
    const bar = barRef.current;

    if (!host || !section || !bar) return;

    const office = mountOffice(host, {
      onInside: (value) => {
        setInside(value);

        if (!value) {
          setChoice(null);
          setPending(null);
        }
      },
      names: officeCabins.map((c) => c.title),
      logoSrc: "/dts-logo.webp",
      onCabin: setCabin,
      onCaption: setCaption,
      onOpen: setSelected,
      progress: () => {
        const rect = section.getBoundingClientRect();
        const denominator = rect.height - host.clientHeight;

        const value =
          denominator > 0
            ? Math.min(1, Math.max(0, -rect.top / denominator))
            : 0;

        bar.style.width = `${value * 100}%`;

        return value;
      },
      onExit: () => {
        setCabin(null);
        setChoice(null);
        setPending(null);
        setInside(false);

        requestAnimationFrame(() => {
          const currentSection = sectionRef.current;

          if (!currentSection) return;

          const top =
            currentSection.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top,
            behavior: "smooth",
          });
        });
      },
    });

    officeRef.current = office;

    return () => {
      office.destroy();
      officeRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (selected === null) return;

    const dialog = dialogRef.current;

    if (!dialog) return;

    dialog.showModal();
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
          className="absolute left-0 top-0 h-0.5 bg-[#ffc983]"
        />

        <div className="absolute bottom-4 left-[clamp(172px,var(--gx,50%),calc(100%-172px))] flex w-[min(336px,calc(100%-16px))] -translate-x-1/2 flex-col items-center gap-2">
          <div className="relative w-full rounded-2xl bg-[#fff3df] px-4 py-3 text-center text-sm text-[#1a120a]">
            <span
              aria-hidden="true"
              className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#fff3df]"
            />
            <p aria-live="polite">{question}</p>
          </div>

          <nav
            aria-label="Reply to the guide"
            className="flex flex-wrap justify-center gap-2"
          >
            {pending ? (
              <>
                <button
                  type="button"
                  onClick={() => move(pending.to)}
                  className={solid}
                >
                  Yes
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
                    View {officeCabins[cabin].title.toLowerCase()}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPending({ to: null })}
                  className={outline}
                >
                  Exit cabin
                </button>

                <button
                  type="button"
                  onClick={() => setPending({ to: 5 })}
                  className={outline}
                >
                  Exit to main door
                </button>
              </>
            ) : choice === 5 ? null : inside ? (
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
                    Our logo
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPending({ to: 5 })}
                  className={outline}
                >
                  Exit to main door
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
          className="m-auto h-[94svh] max-h-[94svh] w-[96vw] max-w-[1440px] overflow-y-auto rounded-xl border-0 bg-[#211b19]/90 p-4 leading-relaxed text-[#f6efe6] shadow-[0_20px_80px_rgba(0,0,0,0.5)] backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 id="cabin-title" className="text-xl font-bold sm:text-2xl">
              {info.title}
            </h2>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close preview"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-xl hover:bg-white/20"
            >
              ×
            </button>
          </div>

          <p className="mt-3 text-sm text-white/75 sm:text-base">
            {info.description}
          </p>

          <CabinDemo cabin={selected!} work={info.work} />

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={info.href}
              className="rounded-md bg-[#ffc983] px-6 py-3 font-semibold text-[#1a120a]"
            >
              Explore
            </Link>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-md border border-white/20 bg-white/10 px-6 py-3 font-semibold"
            >
              Close
            </button>
          </div>
        </dialog>
      )}
    </section>
  );
}
