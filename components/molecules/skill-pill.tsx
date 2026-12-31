import { TechIcon } from "@/components/atoms/tech-icon"

export function SkillPill({ skill }: { skill: string }) {
  return (
    <span className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-muted px-3 text-sm font-medium">
      <TechIcon name={skill} />
      {skill}
    </span>
  )
}
