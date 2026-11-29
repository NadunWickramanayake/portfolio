import Navbar from "@/components/Navbar";
import Avatar from "@/components/Avatar";
import ExperienceTabs from "@/components/ExperienceTabs";
import ProjectCard from "@/components/ProjectCard";
import SentenceContact from "@/components/SentenceContact";
import { GitHubIcon, LinkedInIcon, MailIcon, ResumeIcon } from "@/components/Icons";
import { profile, work, education, achievements, projects } from "@/data/portfolio";

const pill =
  "inline-flex items-center gap-2 rounded-full border border-line bg-soft px-4 py-1.5 text-sm transition hover:border-accent hover:text-accent";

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
                <MailIcon />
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
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={pill}>
                  <ResumeIcon />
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
        <SentenceContact />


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
              <MailIcon className="h-3.5 w-3.5" />
              Email
            </a>
          </span>
        </footer>
      </main>
    </>
  );
}
