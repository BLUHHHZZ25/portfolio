import { portfolioData } from "@/app/data"
import { ProjectCard } from "@/components/molecules/project-card"
import { SectionHeading } from "@/components/molecules/section-heading"

export function Projects() {
  return (
    <section id="projects" className="px-4 py-12 sm:px-8">
      <SectionHeading
        anchor="projects"
        title="Projects"
        description="A selection of products, freelance builds, and experiments shipped over the past few years."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {portfolioData.projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} featured={i === 0} />
        ))}
      </div>
    </section>
  )
}
