import { ExternalLink } from "lucide-react"
import { FallbackImage } from "@/components/atoms/fallback-image"
import { SurfaceCard } from "@/components/atoms/surface-card"
import { Tag } from "@/components/atoms/tag"
import { TechIcon } from "@/components/atoms/tech-icon"
import { cn } from "@/lib/utils"

type Project = {
  title: string
  description: string
  /** Leave out to show the project's logos instead. */
  image?: string
  imageAlt?: string
  stack: string[]
  link: string
}

type ProjectCardProps = {
  project: Project
  /** Wide layout with the image beside the text. */
  featured?: boolean
}

/** Stands in for a screenshot that is missing or fails to load: the project's logos on a dot grid. */
function StackPlaceholder({ stack }: { stack: string[] }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5 bg-muted bg-dot-grid">
      {stack.slice(0, 4).map(tech => (
        <TechIcon key={tech} name={tech} size={32} />
      ))}
    </div>
  )
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  // "#" marks a project without a public page.
  const hasLink = project.link !== "#"

  return (
    <SurfaceCard
      as="article"
      data-reveal
      hover={hasLink}
      className={cn("group relative flex flex-col", featured && "md:col-span-2 md:flex-row")}
    >
      <div
        className={cn(
          "relative aspect-video shrink-0 overflow-hidden border-b border-border",
          featured && "md:aspect-auto md:w-1/2 md:border-b-0 md:border-r",
        )}
      >
        {project.image ? (
          <FallbackImage
            src={project.image}
            alt={project.imageAlt ?? ""}
            fill
            sizes={featured ? "(max-width: 768px) 100vw, 420px" : "(max-width: 768px) 100vw, 400px"}
            className="object-cover object-top"
            fallback={<StackPlaceholder stack={project.stack} />}
          />
        ) : (
          <StackPlaceholder stack={project.stack} />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-base font-semibold leading-snug">
          {hasLink ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors after:absolute after:inset-0 group-hover:text-primary"
            >
              {project.title}
              <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map(tech => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </div>
    </SurfaceCard>
  )
}
