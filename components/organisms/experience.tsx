import { portfolioData } from "@/app/data"
import { SectionHeading } from "@/components/molecules/section-heading"
import { TimelineItem } from "@/components/molecules/timeline-item"

export function Experience() {
  return (
    <section id="experience" className="px-4 py-12 sm:px-8">
      <SectionHeading anchor="experience" title="Work experience" />
      <ol>
        {portfolioData.experience.map(job => (
          <TimelineItem
            key={`${job.company}-${job.period}`}
            title={job.role}
            subtitle={job.company}
            period={job.period}
            highlights={job.highlights}
          />
        ))}
      </ol>

      <h3 data-reveal className="mb-6 mt-12 text-lg font-semibold">
        Education
      </h3>
      <ol>
        {portfolioData.education.map(edu => (
          <TimelineItem
            key={`${edu.school}-${edu.period}`}
            title={edu.degree}
            subtitle={edu.school}
            period={edu.period}
          />
        ))}
      </ol>
    </section>
  )
}
