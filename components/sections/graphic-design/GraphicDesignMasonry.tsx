"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  graphicDesignCategories,
  graphicDesignProjects,
  type GraphicDesignProject,
} from "@/lib/graphicDesign";

export function GraphicDesignMasonry() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] =
    useState<GraphicDesignProject | null>(null);

  const reduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "All"
      ? graphicDesignProjects
      : graphicDesignProjects.filter(
          (project) => project.category === activeCategory,
        );

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="selected-works"
      className="relative px-5 pb-28 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F50A58]">
              Our Creative Work
            </span>

            <h2 className="mt-4 font-[family-name:var(--font-unbounded)] text-3xl font-semibold tracking-tight sm:text-5xl">
              Selected <span className="text-white/35">works.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/45">
            A collection of visual ideas, brand stories and creative experiences
            brought to life by our design team.
          </p>
        </div>

        <div className="mb-10 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {graphicDesignCategories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? "border-[#F50A58] bg-[#F50A58] text-white"
                    : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/30 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.button
                layout
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : (index % 6) * 0.04,
                }}
                className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-xl bg-[#160D20] text-left"
                aria-label={`View ${project.title}`}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={900}
                    height={1100}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/0 to-black/0 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <div>
                      <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#F50A58]">
                        {project.category}
                      </p>

                      <h3 className="text-base font-semibold text-white sm:text-lg">
                        {project.title}
                      </h3>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="py-20 text-center text-sm text-white/40">
            No projects found in this category.
          </p>
        )}

        <div className="mt-16 flex flex-col items-center border-t border-white/10 pt-12 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">
            Have a creative idea?
          </p>

          <h3 className="mt-4 max-w-2xl font-[family-name:var(--font-unbounded)] text-2xl font-medium leading-relaxed sm:text-4xl">
            Let&apos;s make something
            <span className="text-[#F50A58]"> memorable.</span>
          </h3>

          <a
            href="/contact-us/"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#F50A58] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#0B0610]"
          >
            Discuss your project
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="presentation"
          >
            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, scale: 0.95, y: 20 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#160D20] md:flex-row"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
            >
              <div className="relative flex min-h-[280px] flex-1 items-center justify-center overflow-hidden bg-black/30 md:min-h-[70vh]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 767px) 100vw, 65vw"
                  className="object-contain"
                />
              </div>

              <div className="flex w-full flex-col justify-center p-7 md:w-[300px]">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#F50A58]">
                  {selectedProject.category}
                </p>

                <h3 className="mt-4 font-[family-name:var(--font-unbounded)] text-xl font-medium leading-relaxed">
                  {selectedProject.title}
                </h3>

                {selectedProject.description && (
                  <p className="mt-4 text-sm leading-7 text-white/50">
                    {selectedProject.description}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold text-white/80 transition-colors hover:border-[#F50A58] hover:text-[#F50A58]"
                >
                  <X size={15} />
                  Close preview
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-[#F50A58]"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
