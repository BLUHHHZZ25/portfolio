import { Briefcase, GraduationCap } from "lucide-react"
import { portfolioData } from "@/app/data"
import { SectionHeading } from "@/components/molecules/section-heading"
import { TimelineItem } from "@/components/molecules/timeline-item"

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Career"
          title="Work Experience"
          description="Full-time and freelance work shipping production apps, APIs, and websites."
        />

        {/* Timeline — work */}
        <ol className="relative border-l border-[var(--border)] ml-3 md:ml-4 space-y-6 mb-20">
          {portfolioData.experience.map(job => (
            <TimelineItem
              key={`${job.company}-${job.period}`}
              icon={Briefcase}
              title={job.role}
              subtitle={job.company}
              period={job.period}
              highlights={job.highlights}
            />
          ))}
        </ol>

        <SectionHeading
          eyebrow="Background"
          title="Education"
        />

        {/* Timeline — education */}
        <ol className="relative border-l border-[var(--border)] ml-3 md:ml-4 space-y-6">
          {portfolioData.education.map(edu => (
            <TimelineItem
              key={`${edu.school}-${edu.period}`}
              variant="secondary"
              icon={GraduationCap}
              title={edu.degree}
              subtitle={edu.school}
              period={edu.period}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}
