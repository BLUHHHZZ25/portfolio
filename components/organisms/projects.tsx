import { portfolioData } from "@/app/data"
import { FeaturedProjectCard, ProjectCard } from "@/components/molecules/project-card"
import { SectionHeading } from "@/components/molecules/section-heading"

export function Projects() {
  const [featured, ...rest] = portfolioData.projects

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Work"
          title="Projects"
          description="A selection of products, freelance builds, and experiments shipped over the past few years."
        />

        {featured && <FeaturedProjectCard project={featured} />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
