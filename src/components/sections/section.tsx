import { cn } from "@/lib/utils"
import type { ComponentProps, ReactNode } from "react"

type SectionProps = ComponentProps<"section"> & {
  heading: ReactNode
}

export function Section({
  heading,
  children,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("scroll-mt-8 border-t border-border py-10", className)}
      {...props}
    >
      <h2 className="mb-6 text-lg font-medium tracking-tight">{heading}</h2>
      {children}
    </section>
  )
}
