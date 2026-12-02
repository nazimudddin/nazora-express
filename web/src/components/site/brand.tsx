import { BusFront } from "lucide-react"

import { cn } from "@/lib/utils"

export function NazoraMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-10 shrink-0 place-items-center rounded-[14px] bg-[linear-gradient(145deg,#12a08b_0%,#0b7361_48%,#064c3e_100%)] text-white shadow-[0_10px_24px_-12px_rgba(6,76,62,0.95)] ring-1 ring-white/25",
        className
      )}
    >
      <BusFront className="size-[1.15rem]" strokeWidth={2} aria-hidden="true" />
      <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-sun ring-2 ring-ivory" />
    </span>
  )
}

export function NazoraLogo({
  className,
  markClassName,
}: {
  className?: string
  markClassName?: string
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <NazoraMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.0625rem] font-semibold tracking-[-0.025em] text-ink">
          Nazora
        </span>
        <span className="mt-1 text-[0.54rem] font-semibold tracking-[0.34em] text-ink-soft uppercase">
          Express
        </span>
      </span>
    </span>
  )
}
