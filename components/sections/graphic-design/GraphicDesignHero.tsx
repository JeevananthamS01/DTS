"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function GraphicDesignHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[68vh] items-center overflow-hidden px-5 pb-20 pt-36 sm:px-8 lg:px-16">
      <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-[#F50A58]/10 blur-[140px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-[300px] w-[300px] rounded-full bg-[#F50A58]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#F50A58]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F50A58]">
              Creative Department / 02
            </span>
          </div>

          <h1 className="max-w-5xl font-[family-name:var(--font-unbounded)] text-[clamp(2.7rem,7vw,6.8rem)] font-semibold leading-[1.08] tracking-[-0.065em]">
            Ideas made
            <span className="block text-[#F50A58]">visible.</span>
          </h1>

          <div className="mt-8 grid max-w-4xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
              We transform ideas into visual experiences. From distinctive brand
              identities to bold campaign creatives, every design is created to
              make your business stand out.
            </p>

            <Link
              href="#selected-works"
              className="group inline-flex w-fit items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#F50A58]"
            >
              Explore our work
              <ArrowDown
                size={17}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </Link>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/35">
            Design / Identity / Creativity
          </p>

          <Link
            href="/contact-us/"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-white/70 transition-colors hover:text-[#F50A58]"
          >
            Start a project
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
