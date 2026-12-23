import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { Tag } from "@/components/ui/Tag";

export function ProjectCard({ project }: { project: Project }) {
  const { cover } = project;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-elevated">
      {project.video ? (
        // preload="none": nothing downloads until the visitor presses play
        <video
          className="aspect-[16/10] w-full bg-black object-cover"
          poster={cover.src}
          preload="none"
          controls
          muted
          playsInline
          aria-label={`Screen recording of ${project.title}`}
        >
          <source src={project.video} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/10] h-auto w-full object-cover object-top"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2">
          <Tag>{project.kind}</Tag>
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-4 font-mono text-xs text-muted">{project.stack.join(" · ")}</p>
        {(project.liveUrl || project.codeUrl) && (
          <div className="mt-auto flex gap-5 pt-5 text-sm font-medium">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:text-accent-ink">
                Live site <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
              </a>
            )}
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:text-accent-ink">
                Code <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">: {project.title} on GitHub (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
