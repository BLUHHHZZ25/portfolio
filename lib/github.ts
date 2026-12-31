export type ContributionDay = {
  /** ISO date, e.g. "2026-12-31". */
  date: string
  count: number
}

const SIX_HOURS = 60 * 60 * 6

/** "https://github.com/octocat" -> "octocat" */
export function githubLogin(profileUrl: string) {
  return new URL(profileUrl).pathname.split("/").filter(Boolean)[0] ?? ""
}

function attribute(tag: string, name: string) {
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]
}

/** Reads the calendar markup: one <td data-date> per day, one <tool-tip for> with its count. */
export function parseContributions(html: string): ContributionDay[] {
  const counts = new Map<string, number>()
  for (const [, tag, text] of html.matchAll(/(<tool-tip[^>]*>)([^<]*)/g)) {
    const id = attribute(tag, "for")
    if (id) counts.set(id, Number(text.match(/^\s*([\d,]+) contribution/)?.[1].replace(/,/g, "") ?? 0))
  }

  const days: ContributionDay[] = []
  for (const [tag] of html.matchAll(/<td[^>]*data-date[^>]*>/g)) {
    const date = attribute(tag, "data-date")
    const count = counts.get(attribute(tag, "id") ?? "")
    if (date && count !== undefined) days.push({ date, count })
  }
  return days.sort((a, b) => a.date.localeCompare(b.date))
}

/**
 * Public contribution calendar for the last year, refreshed every six hours.
 *
 * Uses the page GitHub renders on every profile because the official API needs a
 * token for this data. Returns null if GitHub is unreachable or its markup
 * changes; callers must render without it.
 */
export async function getContributions(login: string): Promise<ContributionDay[] | null> {
  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(login)}/contributions`, {
      next: { revalidate: SIX_HOURS },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return null
    const days = parseContributions(await res.text())
    return days.length >= 300 ? days : null
  } catch {
    return null
  }
}

export type MonthTotal = {
  /** "2026-12" */
  month: string
  count: number
}

export function summarizeContributions(days: ContributionDay[]) {
  const months = new Map<string, number>()
  let total = 0
  let activeDays = 0
  let streak = 0
  let longestStreak = 0

  for (const { date, count } of days) {
    const month = date.slice(0, 7)
    months.set(month, (months.get(month) ?? 0) + count)
    total += count
    if (count > 0) activeDays++
    streak = count > 0 ? streak + 1 : 0
    longestStreak = Math.max(longestStreak, streak)
  }

  const monthly: MonthTotal[] = [...months].map(([month, count]) => ({ month, count }))
  const busiest = monthly.reduce((best, m) => (m.count > best.count ? m : best), monthly[0])
  return { total, activeDays, longestStreak, monthly, busiest }
}
