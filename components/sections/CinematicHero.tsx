"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteRoutes } from "@/lib/routes";

type ProgressRef = React.MutableRefObject<{ value: number }>;
type Cabin = { title: string; description: string; href: string; number: string };

const cabins: Cabin[] = [
  { number: "01", title: "Digital Marketing", description: "Strategy, campaigns and performance that help brands reach the right audience.", href: "/seo-company-in-coimbatore/" },
  { number: "02", title: "Graphic Designing", description: "Visual identities, campaigns and creative assets that make brands memorable.", href: "/poster-portfolio/" },
  { number: "03", title: "Website Development", description: "Thoughtful digital experiences built for performance, clarity and growth.", href: "/dynamic-website-portfolio/" },
  { number: "04", title: "Marketing (telecalling)", description: "Human conversations, lead qualification and focused customer outreach.", href: "/contact-us/" },
];

const OfficeCanvas = dynamic(
  () => import("@/components/three/cinematic/OfficeCanvas").then((module) => module.OfficeCanvas),
  { ssr: false, loading: () => <div className="absolute inset-0 bg-[#08090d]" /> },
);

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef({ value: 0 });
  const gateOpenRef = useRef(false);
  const logoRevealRef = useRef({ value: 0 });
  const scrollDistanceRef = useRef(0);
  const [knocks, setKnocks] = useState(0);
  const [gateOpen, setGateOpen] = useState(false);
  const [enterArmed, setEnterArmed] = useState(false);
  const [stage, setStage] = useState(0);
  const [activeCabin, setActiveCabin] = useState<number | null>(null);
  const [logoRevealed, setLogoRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const unlockDoor = useCallback(() => {
    if (gateOpenRef.current) return;
    gateOpenRef.current = true;
    setGateOpen(true);
    setEnterArmed(false);
    gsap.to(progressRef.current, { value: 0.025, duration: 1.25, ease: "power3.inOut" });
  }, []);

  const handleKnock = () => {
    if (gateOpenRef.current) return;
    const next = Math.min(knocks + 1, 2);
    setKnocks(next);
    if (next === 2) unlockDoor();
  };

  const handleEnter = () => {
    if (gateOpenRef.current) return;
    scrollDistanceRef.current = 0;
    setEnterArmed(true);
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const keepGateClosed = (event: WheelEvent) => {
      if (!gateOpenRef.current && !enterArmed) event.preventDefault();
    };
    const keepTouchGateClosed = (event: TouchEvent) => {
      if (!gateOpenRef.current && !enterArmed) event.preventDefault();
    };
    window.addEventListener("wheel", keepGateClosed, { passive: false });
    window.addEventListener("touchmove", keepTouchGateClosed, { passive: false });
    return () => {
      window.removeEventListener("wheel", keepGateClosed);
      window.removeEventListener("touchmove", keepTouchGateClosed);
    };
  }, [enterArmed]);

  useEffect(() => {
    if (!enterArmed || gateOpenRef.current) return;
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 0) scrollDistanceRef.current += event.deltaY;
      if (scrollDistanceRef.current >= 65) unlockDoor();
    };
    const onTouchMove = () => {
      scrollDistanceRef.current += 24;
      if (scrollDistanceRef.current >= 65) unlockDoor();
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [enterArmed, unlockDoor]);

  useEffect(() => {
    if (reducedMotion) {
      progressRef.current.value = 1;
      gateOpenRef.current = true;
      logoRevealRef.current.value = 1;
      setGateOpen(true);
      setStage(6);
      setLogoRevealed(true);
      return;
    }
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const playhead = { value: 0 };
      gsap.to(playhead, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=680%",
          pin: true,
          scrub: 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!gateOpenRef.current) {
              progressRef.current.value = 0;
              return;
            }
            progressRef.current.value = self.progress;
            const nextStage = self.progress < 0.18 ? 0 : self.progress < 0.34 ? 1 : self.progress < 0.5 ? 2 : self.progress < 0.66 ? 3 : self.progress < 0.79 ? 4 : self.progress < 0.91 ? 5 : 6;
            setStage((current) => current === nextStage ? current : nextStage);
          },
        },
      });
    }, sectionRef);
    return () => context.revert();
  }, [reducedMotion]);

  const revealLogo = () => {
    setLogoRevealed(true);
    gsap.to(logoRevealRef.current, { value: 1, duration: 1.3, ease: "power3.out" });
  };

  const currentCabin = stage >= 1 && stage <= 4 ? stage - 1 : null;

  return (
    <section ref={sectionRef} className="cinematic-hero relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-[#08090d]" aria-label="Explore the Dazzle Tech Solutions office">
      <div className="absolute inset-0">
        <OfficeCanvas progressRef={progressRef as ProgressRef} gateOpenRef={gateOpenRef} logoRevealRef={logoRevealRef} />
      </div>

      {!gateOpen && (
        <div className="absolute inset-x-5 bottom-[9%] z-20 mx-auto flex max-w-[1440px] flex-col items-center text-center sm:bottom-[11%]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-white/55 sm:text-xs">DAZZLE TECH SOLUTIONS · COIMBATORE</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">A new perspective <span className="text-[#F50A58]">starts here.</span></h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/55">Choose how you would like to enter our creative space.</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={handleKnock} className="rounded-full border border-white/25 bg-white/[0.06] px-7 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-[#F50A58]/70 hover:bg-[#F50A58]/15">
              Knock <span className="ml-2 text-[#F50A58]">{knocks}/2</span>
            </button>
            <button type="button" onClick={handleEnter} className="rounded-full bg-[#F50A58] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_35px_#f50a5840] transition hover:-translate-y-0.5 hover:bg-[#ff3978]">
              Enter <span className="ml-2">↗</span>
            </button>
          </div>
          {knocks === 1 && <p className="mt-4 text-xs tracking-wide text-white/65">One more knock...</p>}
          {knocks >= 2 && <p className="mt-4 text-sm font-medium text-[#ff8bb1]">Give us Snacks. The door is opening!</p>}
          {enterArmed && <p className="mt-4 max-w-sm text-sm text-[#ff8bb1]">You have an idea? Please enter. Scroll a little to open the door.</p>}
        </div>
      )}

      {gateOpen && stage >= 1 && stage <= 4 && currentCabin !== null && (
        <div className="pointer-events-none absolute inset-x-5 bottom-[9%] z-20 mx-auto flex max-w-[1440px] items-end justify-between gap-5 sm:bottom-[10%]">
          <div className="max-w-xl rounded-2xl border border-white/10 bg-[#08090d]/55 p-5 backdrop-blur-xl sm:p-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ff6b9c]">Inside the studio · 0{currentCabin + 1} / 04</p>
            <h2 className="mt-3 text-2xl font-semibold text-white sm:text-4xl">{cabins[currentCabin].title}</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-white/60">{cabins[currentCabin].description}</p>
          </div>
          <button type="button" onClick={() => setActiveCabin(currentCabin)} className="pointer-events-auto shrink-0 rounded-full border border-white/40 bg-white/15 px-5 py-3 text-xs font-semibold text-white shadow-[0_0_35px_#ffffff25] backdrop-blur-2xl transition hover:border-[#F50A58] hover:bg-[#F50A58]/25 sm:px-6 sm:text-sm">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-white shadow-[0_0_12px_#fff]" /> View projects ↗
          </button>
        </div>
      )}

      {gateOpen && stage === 5 && (
        <div className="absolute inset-x-5 bottom-[10%] z-20 mx-auto max-w-[1440px] text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#ff6b9c]">A quieter space for bigger ideas</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">Step into the glass studio.</h2>
        </div>
      )}

      {gateOpen && stage === 6 && !logoRevealed && (
        <div className="absolute inset-x-5 bottom-[12%] z-20 flex justify-center">
          <button type="button" onClick={revealLogo} className="group rounded-full border border-white/35 bg-white/[0.12] px-7 py-4 text-sm font-semibold text-white shadow-[0_0_45px_#ffffff20] backdrop-blur-2xl transition duration-500 hover:border-[#F50A58] hover:bg-[#F50A58]/20">
            <span className="mr-3 inline-block h-2 w-2 rounded-full bg-white shadow-[0_0_16px_#fff] group-hover:bg-[#ff6b9c]" />
            Hover or click to reveal our identity <span className="ml-2">✦</span>
          </button>
        </div>
      )}

      {gateOpen && stage === 6 && logoRevealed && (
        <div className="absolute inset-x-5 bottom-[10%] z-20 mx-auto flex max-w-[1440px] flex-col items-center text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#ff8bb1]">Welcome to Dazzle Tech Solutions</p>
          <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">Make your business <span className="text-[#F50A58]">impossible to miss.</span></h2>
          <Link href={siteRoutes.contact} className="btn pointer-events-auto mt-6">Start your project <span className="ml-3" aria-hidden="true">↗</span></Link>
        </div>
      )}

      {activeCabin !== null && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#050509]/75 p-5 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="cabin-project-title">
          <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#15131b]/95 p-7 shadow-2xl sm:p-9">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#ff6b9c]">Dazzle project desk · {cabins[activeCabin].number}</p>
                <h2 id="cabin-project-title" className="mt-3 text-2xl font-semibold text-white sm:text-3xl">{cabins[activeCabin].title}</h2>
              </div>
              <button type="button" onClick={() => setActiveCabin(null)} aria-label="Close projects" className="rounded-full border border-white/15 px-3 py-2 text-white/70 transition hover:border-[#F50A58] hover:text-white">✕</button>
            </div>
            <p className="mt-4 text-sm leading-7 text-white/60">Explore work from this team and see how we turn ideas into outcomes.</p>
            <Link href={cabins[activeCabin].href} className="mt-7 inline-flex rounded-full bg-[#F50A58] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff3978]">Explore related work ↗</Link>
          </div>
        </div>
      )}

      {!reducedMotion && gateOpen && <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-[9px] uppercase tracking-[0.28em] text-white/35">Scroll to explore</div>}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-[#0b0610]/70 to-transparent" />
    </section>
  );
}
