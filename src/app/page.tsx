import Navbar from "@/components/Navbar";
import Avatar from "@/components/Avatar";
import ExperienceTabs from "@/components/ExperienceTabs";
import ProjectCard from "@/components/ProjectCard";
import { profile, work, education, achievements, projects } from "@/data/portfolio";
const pill =
  "inline-flex items-center gap-2 rounded-full border border-line bg-soft px-4 py-1.5 text-sm transition hover:border-accent hover:text-accent";

function EmailIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://w3.org"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://w3.org"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://w3.org"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="home" className="mx-auto max-w-[720px] px-5 pb-10">
        <section className="grid items-center gap-8 pb-9 pt-10 sm:grid-cols-[1fr_170px] sm:pt-16">
          <div className="order-2 sm:order-1">
            <p className="mb-3.5 inline-flex items-center gap-2 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {profile.status}
            </p>
            <h1 className="mb-2.5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {profile.greeting} <span className="wave">👋</span>
            </h1>
            <p className="mb-3.5 text-lg">{profile.subtitle}</p>
            <p className="mb-3 text-muted">{profile.bio}</p>
            <p className="mb-5 text-muted">{profile.joke}</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-fg bg-fg px-4 py-1.5 text-sm text-bg transition hover:opacity-85"
              >
                <EmailIcon />
                Email
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={pill}
              >
                <GitHubIcon />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={pill}
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              {profile.resume && (
                <a href={profile.resume} className={pill}>
                  Resume
                </a>
              )}
            </div>
          </div>
          <div className="order-1 sm:order-2">
            <Avatar />
          </div>
        </section>

        <ExperienceTabs work={work} education={education} achievements={achievements} />
        <div id="projects" className="mb-5 mt-14 flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">featured projects</h2>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted hover:text-fg"
          >
            view more
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>

        <h2 id="contact" className="mb-5 mt-14 text-2xl font-semibold tracking-tight">
          say hi
        </h2>
        <div className="rounded-2xl border border-line bg-soft p-7">
          <p className="mb-4 text-muted">{profile.contactText}</p>
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-fg bg-fg px-4 py-1.5 text-sm text-bg transition hover:opacity-85"
            >
              <EmailIcon />
              {profile.email}
            </a>
            <a href={`tel:${profile.phoneHref}`} className={pill}>
              {profile.phone}
            </a>
          </div>
        </div>

        <footer className="mt-16 flex flex-wrap justify-between gap-3 border-t border-line pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 text-sm text-muted">
          <span>© 2026 {profile.name}</span>
          <span className="flex gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-fg"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-fg"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-fg"
            >
              <EmailIcon className="h-3.5 w-3.5" />
              Email
            </a>
          </span>
        </footer>
      </main>
    </>
  );
}
