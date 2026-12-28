"use client";

import { useEffect, useState } from "react";
import { clients } from "@/lib/monitorScreens";

type WorkItem = {
  title: string;
  image: string;
  teamMember?: string;
  liveUrl?: string;
  status?: "Live" | "Demo";
};

type Work = WorkItem[];

const liveWebsites = [
  "https://sirukai.com",
  "https://abarnasboutique.com",
  "https://mmconstructionandenterprises.com",
  "https://dpixel.dazzletechsolution.in",
];

function Shot({ item }: { item: WorkItem }) {
  return (
    <div className="relative grid aspect-video w-full place-items-center overflow-hidden bg-gradient-to-br from-[#5a2f12] to-[#1d100b] text-white">
      <span>{item.title}</span>

      <img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 h-full w-full object-cover"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    </div>
  );
}

function WebsitePreview({ work }: { work: Work }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const item = work[active];

  const websiteUrl = item?.liveUrl || liveWebsites[active];

  useEffect(() => {
    setLoaded(false);
  }, [websiteUrl]);

  if (!item || !websiteUrl) return null;

  return (
    <div className="mt-5 w-full overflow-hidden rounded-xl border border-white/15 bg-[#171717]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#202020] p-3">
        <div className="flex min-w-0 flex-1 flex-wrap gap-2">
          {work.map((project, index) => (
            <button
              key={`${project.title}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              className={`rounded-md px-3 py-2 text-xs font-medium transition sm:text-sm ${
                active === index
                  ? "bg-[#F30C5A] text-white"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              {project.title}
            </button>
          ))}
        </div>

        <a
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-md bg-[#ffc983] px-4 py-2 text-xs font-semibold text-[#1a120a] sm:text-sm"
        >
          Visit Website ↗
        </a>
      </div>

      <div className="flex items-center gap-2 border-b border-white/10 bg-[#292929] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />

        <div className="ml-2 min-w-0 flex-1 truncate rounded-full bg-[#151515] px-4 py-2 text-xs text-white/60">
          {websiteUrl}
        </div>

        <span className="hidden text-xs text-white/50 sm:block">
          {item.status || "Live preview"}
        </span>
      </div>

      <div className="relative h-[72svh] min-h-[520px] w-full overflow-auto bg-white">
        {!loaded && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-white text-sm text-black/60">
            <div className="text-center">
              <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-black/15 border-t-[#F30C5A]" />
              Loading website preview...
              <p className="mt-2 text-xs text-black/40">
                If the website blocks embedding, use Visit Website.
              </p>
            </div>
          </div>
        )}

        <iframe
          key={websiteUrl}
          src={websiteUrl}
          title={`${item.title} live website`}
          className="h-full min-h-0 w-full min-w-[1280px] border-0 bg-white"
          loading="lazy"
          allow="fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoaded(true)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#202020] px-4 py-3">
        <p className="text-xs text-white/50">
          Scroll inside the preview to explore the website.
        </p>

        <a
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[#ffc983] hover:underline"
        >
          Open full website ↗
        </a>
      </div>
    </div>
  );
}

export function CabinDemo({
  cabin,
  work = [],
}: {
  cabin: number;
  work?: Work;
}) {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setT((v) => v + 1);
    }, 1200);

    return () => window.clearInterval(id);
  }, []);

  if (cabin === 0) {
    const seo = Math.floor(t / 6) % 2 === 1;

    const steps = seo
      ? [
          "Keyword research",
          "Title and meta tags",
          "Page speed fixes",
          "Google Business profile",
          "Rank tracking",
        ]
      : [
          "Choose objective",
          "Target audience",
          "Upload creative",
          "Set budget",
          "Publish campaign",
        ];

    return (
      <div className="mt-4 grid place-items-center rounded-xl bg-gradient-to-br from-[#10284f] to-[#1b1511] py-6">
        <div className="w-60 rounded-[2rem] border-8 border-black bg-white p-4 text-[#1c1e21]">
          <p className="font-bold text-[#1877f2]">
            {seo ? "SEO optimising" : "Meta ads setup"}
          </p>

          {steps.map((s, k) => (
            <p
              key={s}
              className={`mt-2 rounded-lg p-2 text-sm ${
                k <= t % 6 ? "bg-[#e7f3e9]" : "bg-[#f0f2f5] text-[#8a8d91]"
              }`}
            >
              {k <= t % 6 ? "✓" : "○"} {s}
            </p>
          ))}

          <div className="mt-3 h-2 rounded bg-[#e4e6eb]">
            <div
              className="h-2 rounded bg-[#1877f2] transition-all duration-700"
              style={{
                width: `${Math.min(100, ((t % 6) + 1) * 20)}%`,
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (cabin === 1) {
    const item = work.length ? work[t % work.length] : null;

    if (!item) return null;

    return (
      <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-[#323232] text-sm text-white">
        <div className="bg-[#262626] px-3 py-2">
          <b className="text-[#ff9a00]">Ai</b>&nbsp; File &nbsp;Edit
          &nbsp;Object &nbsp;Type
        </div>

        <div className="flex">
          <div
            className="flex w-10 flex-col items-center gap-3 bg-[#262626] py-3"
            aria-hidden="true"
          >
            {["➤", "✎", "T", "▭", "◯"].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>

          <div className="flex-1 p-4">
            <Shot item={item} />
          </div>
        </div>

        <p className="bg-[#262626] px-3 py-2">{item.title}.ai</p>
      </div>
    );
  }

  if (cabin === 2) {
    return <WebsitePreview work={work} />;
  }

  const sheet = Math.floor(t / 5) % 2 === 1;

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-[#1f1f1f] text-sm text-white">
      <div className="flex gap-1 bg-black px-2 pt-2 text-xs">
        <span
          className={`rounded-t-lg px-4 py-1.5 ${
            sheet ? "opacity-60" : "bg-[#0b5cff]"
          }`}
        >
          Zoom meeting
        </span>

        <span
          className={`rounded-t-lg px-4 py-1.5 ${
            sheet ? "bg-[#107c41]" : "opacity-60"
          }`}
        >
          Clients.xlsx
        </span>
      </div>

      {sheet ? (
        <div className="overflow-x-auto bg-white p-3 text-[#222]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr>
                {["Client", "Service", "Status", "Next step"].map((h) => (
                  <th key={h} className="border bg-[#e2efda] p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {clients.map((row, r) => (
                <tr
                  key={row[0]}
                  className={r === t % clients.length ? "bg-[#fff2cc]" : ""}
                >
                  {row.map((c) => (
                    <td key={c} className="border p-2">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2 p-3">
            {["Vimal(you)", "client A", "Marketing Team Member"].map((n, k) => (
              <div
                key={n}
                className={`grid aspect-video place-items-center rounded-lg border-2 bg-[#333] ${
                  k === t % 4 ? "border-[#23d959]" : "border-transparent"
                }`}
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0b5cff] text-lg">
                  {n[0]}
                </span>

                <span className="text-xs">{n}</span>
              </div>
            ))}
          </div>

          <p className="pb-3 text-center text-xs opacity-70">
            Mute · Stop video · Share screen
          </p>
        </>
      )}
    </div>
  );
}
