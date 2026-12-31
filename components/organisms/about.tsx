import { portfolioData } from "@/app/data"
import { RouteMap } from "@/components/atoms/route-map"
import { CodeCard } from "@/components/molecules/code-card"
import { SectionHeading } from "@/components/molecules/section-heading"

const { bio, experience, location, name, skills, tagline, title } = portfolioData

const currentRoles = experience.filter(job => job.period.endsWith("Present"))

const profile = {
  name,
  role: title,
  location,
  currently: currentRoles.map(job => job.company),
  stack: {
    languages: skills.Languages,
    frontend: skills.Frontend.slice(0, 3),
    backend: skills.Backend,
    databases: skills.Databases.slice(0, 3),
  },
  openToWork: true,
}

export function About() {
  return (
    <section id="about" className="px-4 pb-12 pt-4 sm:px-8 sm:pt-8">
      <div className="relative mb-10 overflow-hidden rounded-lg border border-border">
        <RouteMap className="block h-32 w-full sm:absolute sm:inset-0 sm:size-full" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-background from-30% via-background/80 via-55% to-transparent to-80% sm:block" />
        <div className="relative flex flex-col justify-center gap-2 border-t border-border p-5 sm:min-h-56 sm:border-t-0 sm:px-8 sm:py-8">
          <p className="max-w-[12ch] text-3xl font-bold leading-[1.1] tracking-tight sm:text-[2.75rem]">
            {title}
          </p>
          <p className="text-base leading-snug text-muted-foreground sm:max-w-[32ch] sm:text-lg">
            {tagline}
          </p>
        </div>
      </div>

      <SectionHeading anchor="about" title="About me" />
      <div data-reveal className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-8">
        <CodeCard filename="roger.ts" name="roger" value={profile} />
        <div className="space-y-6">
          <p className="text-base leading-relaxed">{bio}</p>
          <div>
            <h3 className="mb-2 text-sm font-semibold">Currently</h3>
            <ul className="space-y-2 text-sm">
              {currentRoles.map(job => (
                <li key={job.company}>
                  {job.role}
                  <span className="block text-muted-foreground">{job.company}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
