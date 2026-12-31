import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { IconLink } from "@/components/atoms/icon-link"
import { SurfaceCard } from "@/components/atoms/surface-card"
import { Tag } from "@/components/atoms/tag"

type Project = {
  title: string
  description: string
  image: string
  stack: string[]
  link: string
}

type ProjectCardProps = { project: Project }

function screenshotAlt({ title, stack }: Project) {
  return `${title} — ${stack.slice(0, 3).join(", ")} project screenshot`
}

/** Wide two-column card for the lead project. */
export function FeaturedProjectCard({ project }: ProjectCardProps) {
  return (
    <SurfaceCard
      as="article"
      data-reveal
      className="grid grid-cols-1 md:grid-cols-5 mb-6 group"
      hover={false}
    >
      <div className="relative md:col-span-3 h-64 md:h-auto overflow-hidden">
        <Image
          src={project.image}
          alt={screenshotAlt(project)}
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full bg-[var(--background)]/80 backdrop-blur border border-[var(--border)]">
          Featured
        </span>
      </div>
      <div className="md:col-span-2 p-6 md:p-8 flex flex-col justify-center gap-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold leading-tight">{project.title}</h3>
          <IconLink
            href={project.link}
            label={`Open ${project.title}`}
            external
            className="hover:text-[var(--primary)] shrink-0 mt-1"
          >
            <ExternalLink className="w-4 h-4" />
          </IconLink>
        </div>
        <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map(tech => (
            <Tag key={tech} size="md">{tech}</Tag>
          ))}
        </div>
      </div>
    </SurfaceCard>
  )
}

/** Standard card for the project grid. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <SurfaceCard as="article" data-reveal className="group flex flex-col">
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={project.image}
          alt={screenshotAlt(project)}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 to-transparent" />
      </div>
      <div className="p-6 space-y-3 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-tight">{project.title}</h3>
          <IconLink
            href={project.link}
            label={`Open ${project.title}`}
            external
            className="hover:text-[var(--primary)] shrink-0 mt-0.5"
          >
            <ExternalLink className="w-4 h-4" />
          </IconLink>
        </div>
        <p className="text-sm text-[var(--muted-foreground)] leading-relaxed flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map(tech => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </div>
    </SurfaceCard>
  )
}
