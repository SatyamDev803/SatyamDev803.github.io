import Link from "next/link";

import {
  Hanko,
  CraneOnPine,
  PineBranch,
  PineTree,
  PineWithTanzaku,
} from "@/components/inkArt";
import { SectionHead } from "@/components/sectionHead";
import { SiteHeader } from "@/components/siteHeader";
import {
  education,
  experience,
  hackathons,
  highlights,
  links,
  profile,
  projects,
  research,
  skillGroups,
} from "@/lib/content";

const INDEX = [
  { id: "work", en: "Work", note: "What I build" },
  { id: "research", en: "Research", note: "Dropped voice AI calls" },
  { id: "projects", en: "Projects", note: "Things I made" },
  { id: "hackathons", en: "Hackathons", note: "Prizes and placings" },
  { id: "education", en: "Education", note: "Degree and skills" },
  { id: "contact", en: "Contact", note: "Get in touch" },
] as const;

const sectionClass = "scroll-mt-6 py-16 sm:py-24";
const textLink =
  "label-tracked inline-flex items-center gap-2 border-b border-foreground pb-1 transition-colors duration-300 hover:border-shu hover:text-shu";
const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 border px-5 py-2.5 font-sans text-sm font-bold tracking-wide transition-colors duration-300";
const primaryButton = `${buttonBase} border-foreground bg-foreground text-background hover:border-shu hover:bg-shu`;
const secondaryButton = `${buttonBase} border-foreground hover:border-shu hover:text-shu`;

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 sm:px-8">
      <SiteHeader />

      <main id="top">
        {/* Introduction */}
        <section
          aria-labelledby="intro-heading"
          className="grid gap-4 lg:grid-cols-12 lg:gap-6"
        >
          <div className="sheet p-6 sm:p-10 lg:col-span-7 lg:p-12">
            <p className="kicker">Introduction</p>
            <div className="rule" />
            <p className="label-tracked mt-8">
              Founding AI Engineer · técrave, Mumbai
            </p>
            <h1
              id="intro-heading"
              className="mt-4 font-sans text-[2.75rem] font-black leading-[0.95] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]"
            >
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="mt-6 max-w-xl text-2xl leading-snug sm:text-[1.75rem]">
              {profile.tagline}
            </p>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-[1.8] text-foreground/85">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.resumeUrl}
                download="SatyamSharma.pdf"
                className={primaryButton}
              >
                Download résumé <span aria-hidden="true">↓</span>
              </a>
              <a href={`mailto:${profile.email}`} className={secondaryButton}>
                Email me
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {links.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLink}
                  >
                    {l.name} <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-10 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
              {highlights.map((h) => (
                <li key={h.label}>
                  <div className="font-sans text-2xl font-bold tracking-tight">
                    {h.value}
                  </div>
                  <div className="mt-1 text-sm leading-snug text-muted-foreground">
                    {h.label}
                  </div>
                </li>
              ))}
            </ul>

            <nav aria-label="Sections" className="mt-12">
              <ol className="border-t border-border">
                {INDEX.map((item, i) => (
                  <li key={item.id} className="border-b border-border">
                    <a
                      href={`#${item.id}`}
                      className="group flex items-baseline gap-3 px-1 py-4 sm:gap-5"
                    >
                      <span className="text-xl transition-colors duration-300 group-hover:text-shu sm:text-2xl">
                        {item.en}
                      </span>
                      <span className="label-tracked hidden text-muted-foreground sm:inline">
                        {item.note}
                      </span>
                      <span className="ml-auto w-4 text-right text-sm">
                        {i + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <aside className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
            <div className="sheet relative flex aspect-[5/4] items-center justify-center sm:aspect-square lg:aspect-[4/5]">
              <CraneOnPine className="w-3/5 sm:w-3/4" />
              <p className="vertical label-tracked absolute right-4 top-5 text-muted-foreground sm:right-6 sm:top-7">
                Satyam Sharma
              </p>
              <p className="label-tracked absolute bottom-5 left-5 text-muted-foreground sm:bottom-7 sm:left-7">
                Mumbai, India
              </p>
            </div>
            <div className="panel-sage flex flex-col justify-between gap-6 p-6 sm:p-8">
              <p className="kicker text-foreground/70">Now</p>
              <p className="text-lg italic leading-relaxed">
                &ldquo;{profile.now}&rdquo;
              </p>
              <a
                href={`mailto:${profile.email}`}
                className={`${textLink} self-start`}
              >
                Write to me <span aria-hidden="true">→</span>
              </a>
            </div>
          </aside>
        </section>

        {/* Work */}
        <section id="work" className={sectionClass}>
          <SectionHead index={1} title="Work" kicker="What I build" />
          {experience.map((role) => (
            <article key={role.company} className="space-y-6">
              <div className="flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-2xl sm:text-3xl">
                  {role.title}{" "}
                  <span className="text-muted-foreground">
                    at {role.company}
                  </span>
                </h3>
                <p className="label-tracked text-muted-foreground">
                  {role.period} · {role.location}
                </p>
              </div>
              <p className="text-muted-foreground">{role.summary}</p>
              <div className="grid items-start gap-4 lg:grid-cols-5 lg:gap-6">
                {role.clients.map((c, i) => (
                  <div
                    key={c.client}
                    className={`p-6 sm:p-8 ${i === 0 ? "panel lg:col-span-3" : "panel-sage lg:col-span-2"}`}
                  >
                    <p className="label-tracked text-muted-foreground">
                      Client
                    </p>
                    <h4 className="mt-1 text-xl sm:text-2xl">{c.client}</h4>
                    <ol className="mt-6 space-y-4">
                      {c.bullets.map((b, j) => (
                        <li
                          key={b}
                          className="grid grid-cols-[1.75rem_1fr] gap-2 text-[0.95rem] leading-relaxed"
                        >
                          <span className="pt-1 font-sans text-[0.7rem] font-bold text-muted-foreground">
                            {String(j + 1).padStart(2, "0")}
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>

        {/* Research */}
        <section id="research" className={sectionClass}>
          <SectionHead
            index={2}
            title="Research"
            kicker="Independent research"
          />
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="panel-sage p-6 sm:p-10 lg:col-span-7">
              <p className="label-tracked text-muted-foreground">
                {research.tagline}
              </p>
              <h3 className="mt-2 text-3xl sm:text-4xl">{research.title}</h3>
              <p className="mt-6 leading-[1.8]">{research.description}</p>
              <p className="mt-6 text-sm text-muted-foreground">
                {research.tech.join(" · ")}
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                <Link href="/blog/duplexresume/" className={textLink}>
                  Read the write-up <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={research.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLink}
                >
                  Code and preprint <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="sheet flex min-h-64 items-center justify-center p-6 sm:p-10 lg:col-span-5">
              <PineWithTanzaku className="w-full max-w-sm" />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className={sectionClass}>
          <SectionHead index={3} title="Projects" kicker="Things I made" />
          <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
            {projects.map((p) => (
              <article
                key={p.title}
                className="sheet flex flex-col gap-4 p-6 sm:p-8"
              >
                <p className="label-tracked text-muted-foreground">
                  {p.tagline}
                </p>
                <h3 className="text-2xl">{p.title}</h3>
                <p className="flex-1 leading-relaxed text-foreground/85">
                  {p.description}
                </p>
                <p className="text-sm text-muted-foreground">
                  {p.tech.join(" · ")}
                </p>
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textLink} self-start`}
                  aria-label={`${p.title} on GitHub`}
                >
                  GitHub <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Hackathons */}
        <section id="hackathons" className={sectionClass}>
          <SectionHead
            index={4}
            title="Hackathons"
            kicker="Prizes and placings"
          />
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <ol className="border-t border-border lg:col-span-8">
              {hackathons.map((h, i) => (
                <li
                  key={h.event}
                  className="grid grid-cols-[1.75rem_1fr] gap-x-2 gap-y-1 border-b border-border py-5 sm:grid-cols-[2.5rem_1fr_1fr_1fr] sm:gap-x-6"
                >
                  <span className="pt-1 font-sans text-[0.7rem] font-bold text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg">{h.event}</span>
                  <span className="col-start-2 text-muted-foreground sm:col-start-auto">
                    {h.url ? (
                      <a
                        href={h.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-shu"
                      >
                        {h.project}
                      </a>
                    ) : (
                      h.project
                    )}
                  </span>
                  <span className="col-start-2 sm:col-start-auto">
                    {h.result}
                  </span>
                </li>
              ))}
            </ol>
            <div className="sheet flex aspect-[4/3] items-center justify-center p-6 sm:aspect-[16/9] lg:col-span-4 lg:aspect-[4/5]">
              <PineTree className="h-full max-h-72 w-auto" />
            </div>
          </div>
        </section>

        {/* Education and skills */}
        <section id="education" className={sectionClass}>
          <SectionHead index={5} title="Education" kicker="Degree and skills" />
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            <div className="grid content-start gap-4 lg:gap-6">
              <div className="panel p-6 sm:p-10">
                <h3 className="text-2xl sm:text-3xl">{education.degree}</h3>
                <p className="mt-2 text-muted-foreground">{education.school}</p>
                <p className="label-tracked mt-4 text-muted-foreground">
                  {education.period}
                </p>
                <p className="mt-2">{education.grade}</p>
                <p className="label-tracked mt-8 text-muted-foreground">
                  Coursework
                </p>
                <p className="mt-2 leading-relaxed">
                  {education.coursework.join(" / ")}
                </p>
              </div>
              <div className="sheet flex items-center justify-center p-6 sm:p-10">
                <PineBranch className="w-full max-w-md" />
              </div>
            </div>
            <div className="sheet p-6 sm:p-10">
              <dl className="space-y-6">
                {skillGroups.map((g) => (
                  <div key={g.name}>
                    <dt className="label-tracked text-muted-foreground">
                      {g.name}
                    </dt>
                    <dd className="mt-2 leading-relaxed">
                      {g.skills.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className={sectionClass}>
          <SectionHead index={6} title="Contact" kicker="Get in touch" />
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="panel-sage flex flex-col justify-between gap-10 p-6 sm:p-10 lg:col-span-5">
              <Hanko className="w-20 sm:w-24" />
              <div className="space-y-2">
                <p className="label-tracked text-muted-foreground">Based in</p>
                <p className="text-2xl">{profile.location}</p>
                <p className="text-muted-foreground">
                  India Standard Time, UTC+5:30
                </p>
              </div>
            </div>
            <div className="sheet p-6 sm:p-10 lg:col-span-7">
              <p className="label-tracked text-muted-foreground">
                Work with me
              </p>
              <p className="mt-2 text-2xl leading-snug sm:text-3xl">
                {profile.availability}.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-block break-all border-b-2 border-foreground pb-1 font-sans text-lg font-bold transition-colors hover:border-shu hover:text-shu sm:text-2xl"
              >
                {profile.email}
              </a>
              <ul className="mt-10 border-t border-border">
                {links.map((l) => (
                  <li key={l.name} className="border-b border-border">
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline gap-4 py-4"
                    >
                      <span className="text-xl transition-colors group-hover:text-shu">
                        {l.name}
                      </span>
                      <span className="ml-auto text-sm text-muted-foreground">
                        {l.handle}
                      </span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
                <li className="border-b border-border">
                  <Link
                    href="/blog/"
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="text-xl transition-colors group-hover:text-shu">
                      Writing
                    </span>
                    <span className="ml-auto text-sm text-muted-foreground">
                      Notes on what I build
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
                <li className="border-b border-border">
                  <a
                    href={profile.resumeUrl}
                    download="SatyamSharma.pdf"
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="text-xl transition-colors group-hover:text-shu">
                      Résumé
                    </span>
                    <span className="ml-auto text-sm text-muted-foreground">
                      PDF, one page
                    </span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-3 border-t border-border py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Satyam Sharma</p>
        <p>Built in Mumbai</p>
      </footer>
    </div>
  );
}
