import {
  ArrowRight,
  ArrowUpRight,
  Headphones,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react"

import { JourneyScene } from "./journey-scene"

const ROUTES = [
  ["Lahore", "Islamabad"],
  ["Karachi", "Hyderabad"],
  ["Multan", "Faisalabad"],
] as const

const AVATARS = [
  { initials: "AK", gradient: "from-[#0f766e] to-[#0d9488]" },
  { initials: "SR", gradient: "from-[#b45309] to-[#f59e0b]" },
  { initials: "MJ", gradient: "from-[#334155] to-[#64748b]" },
]

const FEATURES = [
  { icon: ShieldCheck, label: "Instant refunds" },
  { icon: MapPin, label: "Live bus tracking" },
  { icon: Headphones, label: "24/7 human support" },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-28 overflow-hidden bg-ivory"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-14%] size-[42rem] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.24),transparent_66%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(45,212,191,0.16),transparent_66%)]" />
        <div className="absolute top-1/3 -left-48 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(245,165,36,0.18),transparent_66%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(245,165,36,0.09),transparent_66%)]" />
        <div className="hero-grid absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 pt-10 pb-14 sm:pt-14 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-12 lg:pt-16 lg:pb-20 xl:gap-16">
          {/* Copy */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand/20 bg-white/70 py-1.5 pr-3.5 pl-3 text-[11px] font-medium text-ink-soft shadow-[0_8px_24px_-18px_rgba(6,78,59,0.6)] backdrop-blur dark:border-white/10 dark:bg-white/5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
              </span>
              <span className="text-[10px] font-semibold tracking-[0.16em] text-brand uppercase">
                Now boarding
              </span>
              <span className="h-3 w-px bg-ink/15" />
              Across 240+ routes
            </div>

            <h1 className="mt-6 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-ink sm:text-6xl lg:text-[4.05rem] xl:text-[4.6rem]">
              Your Journey,
              <span className="relative mt-1 block w-fit">
                <span className="bg-[linear-gradient(100deg,#065f46_0%,#0d9488_45%,#14b8a6_100%)] bg-clip-text text-transparent dark:bg-[linear-gradient(100deg,#a7f3d0_0%,#5eead4_45%,#2dd4bf_100%)]">
                  Our Priority.
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 16"
                  fill="none"
                  className="absolute -bottom-1 left-0 h-auto w-full text-sun sm:-bottom-2"
                >
                  <path
                    d="M3 12C64 4 158 3 297 8"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    pathLength={1}
                    className="hero-underline"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-pretty text-ink-soft sm:text-[1.0625rem] sm:leading-8">
              From quick city hops to long-haul overnighters — compare
              schedules, pick your favourite seat, and travel in comfort.
              Booking your next bus has never felt this effortless.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <a
                href="#routes"
                className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(120deg,#0d9488_0%,#0f766e_45%,#065f46_100%)] px-7 text-sm font-semibold text-white shadow-[0_20px_40px_-18px_rgba(6,95,70,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_50px_-18px_rgba(6,95,70,0.95)] focus-visible:ring-3 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory focus-visible:outline-none"
              >
                <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.38),transparent)] transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <span className="relative">Book Your Ticket</span>
                <ArrowUpRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#routes"
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-ink/10 bg-white/60 px-5 text-sm font-medium text-ink backdrop-blur transition-colors duration-200 hover:border-brand/30 hover:bg-white/90 focus-visible:ring-3 focus-visible:ring-brand/30 focus-visible:outline-none dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <span className="grid size-6 place-items-center rounded-full bg-brand/10 text-brand transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="size-3.5" />
                </span>
                Explore routes
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex items-center">
                <div className="flex -space-x-2.5">
                  {AVATARS.map((avatar) => (
                    <span
                      key={avatar.initials}
                      className={`grid size-8 place-items-center rounded-full bg-gradient-to-br ${avatar.gradient} text-[10px] font-semibold text-white ring-2 ring-ivory`}
                    >
                      {avatar.initials}
                    </span>
                  ))}
                  <span className="grid size-8 place-items-center rounded-full border border-ink/10 bg-white/80 text-[10px] font-semibold text-ink-soft ring-2 ring-ivory dark:border-white/10 dark:bg-white/10">
                    +1M
                  </span>
                </div>
                <span className="ml-3 text-xs font-medium text-ink-soft">
                  Happy travellers
                </span>
              </div>

              <div className="hidden h-8 w-px bg-ink/10 sm:block" />

              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="size-3.5 fill-sun text-sun"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1.5 text-xs font-semibold text-ink">
                    4.9
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-ink-soft">
                  18,400+ verified reviews
                </p>
              </div>
            </div>

            <ul
              id="about"
              className="mt-9 flex scroll-mt-28 flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/10 pt-6 text-xs font-medium text-ink-soft"
            >
              {FEATURES.map((feature) => (
                <li key={feature.label} className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-lg bg-brand/10 text-brand">
                    <feature.icon className="size-3.5" />
                  </span>
                  {feature.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Animated illustration */}
          <div className="relative mx-auto w-full max-w-[34.5rem] lg:mx-0 lg:justify-self-end">
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 rounded-[3.5rem] bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.3),transparent_58%),radial-gradient(circle_at_82%_82%,rgba(245,165,36,0.2),transparent_55%)] blur-2xl dark:bg-[radial-gradient(circle_at_30%_20%,rgba(45,212,191,0.18),transparent_58%),radial-gradient(circle_at_82%_82%,rgba(245,165,36,0.1),transparent_55%)]"
            />
            <div
              aria-hidden="true"
              className="absolute -top-5 -right-5 hidden size-28 rounded-full border border-dashed border-brand/25 sm:block dark:border-brand/20"
            />

            <JourneyScene />
          </div>
        </div>

        {/* Popular routes + support */}
        <div className="relative border-t border-ink/10">
          <div className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              id="routes"
              className="flex scroll-mt-28 flex-wrap items-center gap-2"
            >
              <span className="mr-1 w-full text-[10px] font-semibold tracking-[0.22em] text-ink-soft/80 uppercase sm:w-auto">
                Popular routes
              </span>
              {ROUTES.map(([from, to]) => (
                <span
                  key={`${from}-${to}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/60 px-3 py-1.5 text-[11px] font-medium text-ink-soft dark:border-white/10 dark:bg-white/5"
                >
                  {from}
                  <ArrowRight
                    className="size-3 text-brand/70"
                    aria-hidden="true"
                  />
                  {to}
                </span>
              ))}
            </div>

            <a
              id="contact"
              href="mailto:hello@nazoraexpress.com"
              className="group flex scroll-mt-28 items-center gap-2.5 text-xs font-medium text-ink-soft transition-colors hover:text-ink"
            >
              <span className="grid size-7 place-items-center rounded-full bg-brand/10 text-brand transition-transform duration-300 group-hover:-translate-y-0.5">
                <Headphones className="size-3.5" />
              </span>
              <span>24/7 support</span>
              <span className="h-3 w-px bg-ink/15" />
              <span className="font-semibold text-ink underline decoration-brand/30 decoration-2 underline-offset-4">
                hello@nazoraexpress.com
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
