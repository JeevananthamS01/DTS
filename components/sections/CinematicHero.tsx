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

  useEffect(() => {
    return mountOffice(hostRef.current!, {
      names: officeCabins.map((c) => c.title),
      logoSrc: "/dts-logo.webp",
      onCabin: setCabin,
      onCaption: setCaption,
      onOpen: setSelected,
      progress: () => {
        const rect = sectionRef.current!.getBoundingClientRect();
        const value = Math.min(
          1,
          Math.max(
            0,
            -rect.top / (rect.height - hostRef.current!.clientHeight),
          ),
        );
        barRef.current!.style.width = `${value * 100}%`;
        return value;
      },
    });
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
      className="relative h-[1100vh] bg-[#0d0a08] text-[#f6efe6]"
      aria-label="Dazzle Tech Solutions office walkthrough"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={hostRef} className="absolute inset-0" />
        <div
          ref={barRef}
          className="absolute left-0 top-0 h-0.5 bg-[#ffc983]"
        />
        <p
          aria-live="polite"
          className="pointer-events-none absolute inset-x-0 bottom-6 text-center text-[15px] [text-shadow:0_1px_8px_#000]"
        >
          {caption}
        </p>
        {cabin !== null && (
          <button
            type="button"
            onClick={() => setSelected(cabin)}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#ffc983] px-6 py-3 text-[15px] font-semibold text-[#1a120a]"
          >
            View {officeCabins[cabin].title.toLowerCase()}
          </button>
        )}
      </div>

      {info && (
        <dialog
          ref={dialogRef}
          onClose={() => setSelected(null)}
          data-lenis-prevent
          aria-labelledby="cabin-title"
          className="m-auto max-h-[85%] w-[min(820px,calc(100%-32px))] overflow-y-auto rounded-xl border border-[#6b5138] bg-[#1b1511] p-6 leading-relaxed text-[#f6efe6] backdrop:bg-black/70"
        >
          <h2 id="cabin-title" className="text-2xl font-bold">
            {info.title}
          </h2>
          <p className="mt-3">{info.description}</p>
          <CabinDemo cabin={selected!} work={info.work} />
          <div className="mt-5 flex gap-3">
            <Link
              href={info.href}
              className="rounded-md bg-[#ffc983] px-6 py-3 font-semibold text-[#1a120a]"
            >
              Explore
            </Link>
            <form method="dialog">
              <button className="rounded-md border border-[#6b5138] px-6 py-3 font-semibold">
                Close
              </button>
            </form>
          </div>
        </dialog>
      )}
    </section>
  );
}
