import { portfolioData } from "@/app/data"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1216px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 text-xs text-muted-foreground sm:px-6">
        <p>
          © {new Date().getFullYear()} {portfolioData.name}. Built with Next.js, Tailwind, and shadcn/ui.
        </p>
        <a href="#top" className="rounded-sm py-2 transition-colors hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  )
}
