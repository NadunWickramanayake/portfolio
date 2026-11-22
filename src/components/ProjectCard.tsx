import Image from "next/image";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="mb-6 overflow-hidden rounded-2xl border border-line transition duration-200 hover:-translate-y-0.5 hover:border-accent">
      {p.image ? (
        <Image src={p.image} alt={`${p.title} screenshot`} width={1280} height={720} className="h-48 w-full object-cover" />
      ) : (
        <div
          className="grid h-48 place-items-center px-4 text-center text-4xl font-extrabold tracking-tight text-white"
          style={{ backgroundImage: p.gradient }}
          role="img"
          aria-label={`${p.title} preview`}
        >
          {p.title}
        </div>
      )}
      <div className="p-5">
        <h3 className="mb-1.5 text-xl font-semibold">{p.title}</h3>
        <p className="mb-3.5 text-muted">{p.description}</p>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-line bg-soft px-2.5 py-0.5 text-xs text-muted">
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-4 text-sm">
          {p.links.map((l) => (
            <a key={l.label} href={l.href} className="text-accent hover:underline">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
