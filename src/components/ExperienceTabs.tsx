"use client";

import Image from "next/image";
import { useState } from "react";
import type { Entry } from "@/data/portfolio";

export default function ExperienceTabs({
  work,
  education,
  achievements,
}: {
  work: Entry[];
  education: Entry[];
  achievements: Entry[];
}) {
  const [tab, setTab] = useState<"work" | "education" | "achievements">("work");
  const entries = { work, education, achievements }[tab];

  return (
    <div className="mt-10">
      {/* full-width switch */}
      <div role="tablist" className="grid grid-cols-3 rounded-xl border border-line bg-soft p-1">
        {(["work", "education", "achievements"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-lg py-2 text-sm font-medium capitalize transition ${
              tab === t ? "bg-bg text-fg shadow-sm" : "text-muted hover:text-fg"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* bordered box with the timeline */}
      <div role="tabpanel" className="mt-4 rounded-2xl border border-line p-4 sm:p-5">
        {entries.map((e, i) => (
          <div key={e.org} className="relative grid grid-cols-[44px_1fr] gap-4 pb-8 last:pb-0">
            {i < entries.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-0 left-[21px] top-12 w-px bg-line" />
            )}

            <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-line bg-soft font-bold">
              {e.logo ? (
                <Image src={e.logo} alt="" width={44} height={44} className="h-full w-full bg-white object-contain p-1" />
              ) : (
                e.badge
              )}
            </div>

            <div>
              <h3 className="font-semibold">{e.org}</h3>

              {e.roles.map((r, ri) => (
                <div key={r.title + r.period} className={ri > 0 ? "mt-5" : ""}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                    <p className="text-muted">{r.title}</p>
                    <p className="text-xs text-muted">{r.period}</p>
                  </div>

                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm">
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>

                  {r.link && (
                    <a
                      href={r.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-fg px-2.5 py-1 text-xs font-semibold text-bg hover:opacity-85"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
                      </svg>
                            {r.link.label}
                            <span aria-hidden="true" className="nudge text-sm font-extrabold">→</span>
                      </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}