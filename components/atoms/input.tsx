import { cn } from "@/lib/utils"

const fieldStyles =
  "w-full rounded-md border border-border bg-background px-3 py-2.5 text-base sm:text-sm placeholder:text-muted-foreground transition-colors focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(fieldStyles, className)} {...props} />
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(fieldStyles, "resize-none", className)} {...props} />
}
