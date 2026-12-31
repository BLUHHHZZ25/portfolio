import Image from "next/image"

type SkillPillProps = {
  skill: string
  /** Logo URL. Falls back to the skill's first two letters when omitted. */
  icon?: string
}

export function SkillPill({ skill, icon }: SkillPillProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--background)]/60 backdrop-blur text-sm font-medium transition-colors hover:border-[var(--primary)]/40 hover:bg-[var(--muted)]/50">
      {icon ? (
        <Image src={icon} alt="" width={18} height={18} loading="lazy" aria-hidden="true" />
      ) : (
        <span className="inline-flex w-[18px] h-[18px] items-center justify-center rounded bg-[var(--muted)] text-[9px] font-bold text-[var(--muted-foreground)]">
          {skill.slice(0, 2).toUpperCase()}
        </span>
      )}
      <span className="text-[var(--foreground)]">{skill}</span>
    </div>
  )
}
