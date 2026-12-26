import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type ProjectDetail } from "@/data/projects";
import Background from "../ui/Background";
import ProjectFigure from "./ProjectFigure";

const buttonClass =
  "inline-flex items-center gap-2 rounded-[6px] bg-[#d3e6fb] px-5 py-3 font-montserrat text-[16px] font-medium text-[#031028] transition-colors hover:bg-[#b8d9f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0b429]";

function ProjectLink({ project }: { project: ProjectDetail }) {
  if (!project.link) return null;
  const external = project.link.startsWith("http");
  const label = project.linkLabel ?? "View project";

  return (
    <div className="mt-8">
      {external ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          {label}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      ) : (
        <Link href={project.link} className={buttonClass}>
          {label}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function Facts({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <dt className="mb-3 font-montserrat text-[15px] font-semibold text-white">
        {title}
      </dt>
      <dd>
        <ul className="space-y-1.5 font-montserrat text-[15px] leading-snug text-[#c9bfa8]">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

export default function ProjectDetailComponent({
  project,
}: {
  project: ProjectDetail;
}) {
  const position = projects.findIndex((item) => item.id === project.id);
  const next = projects[(position + 1) % projects.length];

  return (
    <Background theme="blog">
      <article className="mx-auto max-w-[1160px] pb-24 pl-11 pr-5 pt-28 sm:px-12 lg:pt-36">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-montserrat text-[15px] text-[#c9bfa8] transition-colors hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All work
        </Link>

        <header className="mt-10">
          <h1 className="max-w-[15ch] text-balance font-montserrat text-[clamp(2.25rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
            {project.title}
          </h1>
          <p className="mt-6 max-w-[40ch] text-pretty font-montserrat text-[clamp(1.15rem,2.2vw,1.5rem)] leading-relaxed text-[#ece4d0]">
            {project.description}
          </p>
          <ProjectLink project={project} />
        </header>

        <div className="mt-14">
          <ProjectFigure figure={project.hero} tone={project.tone} priority />
        </div>

        <dl className="mt-14 grid gap-10 border-y border-white/15 py-10 sm:grid-cols-2">
          <Facts title="My role" items={project.myRole} />
          {project.stack && <Facts title="Built with" items={project.stack} />}
        </dl>

        {project.story.map((section) => (
          <section key={section.heading} className="mt-20 lg:mt-28">
            <div className="grid gap-5 lg:grid-cols-[320px_1fr] lg:gap-12">
              <h2 className="text-balance font-montserrat text-[28px] font-semibold leading-tight tracking-[-0.02em] text-white">
                {section.heading}
              </h2>
              <div className="max-w-[62ch] space-y-5 font-montserrat text-[18px] leading-[1.8] text-[#ece4d0]">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            {section.figure && (
              <div className="mt-10">
                <ProjectFigure figure={section.figure} tone={project.tone} />
              </div>
            )}
          </section>
        ))}

        <Link
          href={`/projects/${next.id}`}
          className="group mt-28 flex items-center justify-between gap-6 border-t border-white/15 pt-10"
        >
          <span>
            <span className="block font-montserrat text-[15px] text-[#c9bfa8]">
              Next project
            </span>
            <span className="mt-1 block font-montserrat text-[clamp(1.5rem,4vw,2.5rem)] font-semibold text-white transition-colors group-hover:text-[#f0b429]">
              {next.title}
            </span>
          </span>
          <ArrowRight
            size={32}
            aria-hidden="true"
            className="shrink-0 text-white transition-transform group-hover:translate-x-2 group-hover:text-[#f0b429]"
          />
        </Link>
      </article>
    </Background>
  );
}
