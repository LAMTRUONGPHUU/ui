import type { ReactNode } from "react"

export function PreviewTile({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex min-h-28 flex-col justify-between gap-4 rounded-lg border bg-card p-4 text-card-foreground shadow-xs">
      <div className="text-xs font-medium text-muted-foreground uppercase">
        {label}
      </div>
      <div className="flex min-h-10 items-center">{children}</div>
    </div>
  )
}
