import { portfolioData } from "@/app/data"
import { SectionHeading } from "@/components/molecules/section-heading"
import { SkillPill } from "@/components/molecules/skill-pill"

export function Skills() {
  return (
    <section id="skills" className="px-4 py-12 sm:px-8">
      <SectionHeading
        anchor="skills"
        title="Tech stack"
        description="The tools I reach for across mobile, web, backend, and cloud work."
      />
      <dl>
        {Object.entries(portfolioData.skills).map(([category, skills]) => (
          <div
            key={category}
            data-reveal
            className="grid gap-x-6 gap-y-2.5 border-t border-border py-4 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[148px_minmax(0,1fr)]"
          >
            <dt className="text-sm font-medium text-muted-foreground sm:leading-9">{category}</dt>
            <dd className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <SkillPill key={skill} skill={skill} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
