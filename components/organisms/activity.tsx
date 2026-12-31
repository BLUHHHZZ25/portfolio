import { portfolioData } from "@/app/data"
import { ContributionGraph } from "@/components/molecules/contribution-graph"
import { SectionHeading } from "@/components/molecules/section-heading"
import { Stat } from "@/components/molecules/stat"
import { getContributions, githubLogin, summarizeContributions } from "@/lib/github"

const profileUrl = portfolioData.social.github
const number = new Intl.NumberFormat("en-US")
const monthName = (month: string, style: "long" | "short" = "long") =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: style,
    year: "numeric",
    timeZone: "UTC",
  })

export async function Activity() {
  const days = await getContributions(githubLogin(profileUrl))
  const summary = days && summarizeContributions(days)

  return (
    <section id="activity" className="px-4 py-12 sm:px-8">
      <SectionHeading anchor="activity" title="GitHub activity" />
      {days && summary ? (
        <div data-reveal className="space-y-8">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Stat label="Contributions" value={number.format(summary.total)} detail="in the last year" />
            <Stat label="Active days" value={number.format(summary.activeDays)} detail={`${Math.round((summary.activeDays / days.length) * 100)}% of the year`} />
            <Stat label="Longest streak" value={`${summary.longestStreak} days`} detail="in a row" />
            <Stat
              label="Busiest month"
              value={monthName(summary.busiest.month, "short")}
              detail={`${number.format(summary.busiest.count)} contributions`}
            />
          </dl>

          <ContributionGraph days={days} />

          <details className="group text-sm">
            <summary className="w-fit cursor-pointer rounded-sm py-2 text-muted-foreground transition-colors hover:text-foreground">
              Monthly totals
            </summary>
            <table className="mt-3 w-full max-w-xs text-left tabular-nums">
              <thead className="text-xs text-muted-foreground">
                <tr>
                  <th scope="col" className="py-1.5 font-medium">Month</th>
                  <th scope="col" className="py-1.5 text-right font-medium">Contributions</th>
                </tr>
              </thead>
              <tbody>
                {summary.monthly.map(({ month, count }) => (
                  <tr key={month} className="border-t border-border">
                    <th scope="row" className="py-1.5 font-normal">{monthName(month)}</th>
                    <td className="py-1.5 text-right">{number.format(count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>
      ) : (
        <p className="text-base">
          See my recent work on{" "}
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
            my GitHub profile
          </a>
          .
        </p>
      )}
    </section>
  )
}
