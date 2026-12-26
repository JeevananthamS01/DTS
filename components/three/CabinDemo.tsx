"use client";

import { useEffect, useState } from "react";
import { clients } from "@/lib/monitorScreens";

type Work = { title: string; image: string }[];

function Shot({ item }: { item: { title: string; image: string } }) {
  return (
    <div
      key={item.image}
      className="relative grid aspect-video w-full place-items-center overflow-hidden bg-gradient-to-br from-[#5a2f12] to-[#1d100b] text-white"
    >
      <span>{item.title}</span>
      <img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 h-full w-full object-cover"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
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
    const id = window.setInterval(() => setT((v) => v + 1), 1200);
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
              className={`mt-2 rounded-lg p-2 text-sm ${k <= t % 6 ? "bg-[#e7f3e9]" : "bg-[#f0f2f5] text-[#8a8d91]"}`}
            >
              {k <= t % 6 ? "✓" : "○"} {s}
            </p>
          ))}
          <div className="mt-3 h-2 rounded bg-[#e4e6eb]">
            <div
              className="h-2 rounded bg-[#1877f2] transition-all duration-700"
              style={{ width: `${Math.min(100, ((t % 6) + 1) * 20)}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (cabin === 1 || cabin === 2) {
    const item = work[t % Math.max(1, work.length)];
    if (!item) return null;
    return (
      <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-[#323232] text-sm text-white">
        {cabin === 1 ? (
          <>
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
          </>
        ) : (
          <>
            <div className="flex gap-1 bg-[#202124] px-2 pt-2">
              {work.map((w) => (
                <span
                  key={w.title}
                  className={`min-w-0 flex-1 truncate rounded-t-lg px-3 py-1.5 text-xs ${w === item ? "bg-[#35363a]" : "opacity-60"}`}
                >
                  {w.title}
                </span>
              ))}
            </div>
            <div className="bg-[#35363a] p-2">
              <p className="rounded-full bg-[#202124] px-4 py-1 text-xs">
                localhost:3000/{item.title.toLowerCase().replace(/ /g, "-")}
              </p>
            </div>
            <Shot item={item} />
          </>
        )}
      </div>
    );
  }

  const sheet = Math.floor(t / 5) % 2 === 1;
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-[#1f1f1f] text-sm text-white">
      <div className="flex gap-1 bg-black px-2 pt-2 text-xs">
        <span
          className={`rounded-t-lg px-4 py-1.5 ${sheet ? "opacity-60" : "bg-[#0b5cff]"}`}
        >
          Zoom meeting
        </span>
        <span
          className={`rounded-t-lg px-4 py-1.5 ${sheet ? "bg-[#107c41]" : "opacity-60"}`}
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
            {[
              "You",
              "Sample client A",
              "Marketing lead",
              "Sample client B",
            ].map((n, k) => (
              <div
                key={n}
                className={`grid aspect-video place-items-center rounded-lg border-2 bg-[#333] ${k === t % 4 ? "border-[#23d959]" : "border-transparent"}`}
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
