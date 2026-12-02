"use client"

import { useEffect, useState, type CSSProperties } from "react"
import { BusFront, Clock3 } from "lucide-react"

import { cn } from "@/lib/utils"

type Phase = "arrive" | "board" | "depart"

const SEQUENCE = [
  { id: "arrive", duration: 2800 },
  { id: "board", duration: 3400 },
  { id: "depart", duration: 3200 },
] as const

const PASSENGERS = [
  {
    left: "22.5%",
    color: "#0f766e",
    skin: "#f1c8a8",
    delay: "0ms",
    bag: false,
  },
  {
    left: "26.5%",
    color: "#b45309",
    skin: "#c98d63",
    delay: "110ms",
    bag: true,
  },
  {
    left: "30.5%",
    color: "#334155",
    skin: "#8a5a3c",
    delay: "220ms",
    bag: false,
  },
]

const TIMELINE = [
  { id: "arrive", label: "Arriving" },
  { id: "board", label: "Boarding" },
  { id: "depart", label: "En route" },
] as const

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(query.matches)

    onChange()
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  return reduced
}

function Passenger({ person }: { person: (typeof PASSENGERS)[number] }) {
  return (
    <div
      className="passenger absolute bottom-[21%] z-10 w-[4.6%] min-w-[13px]"
      style={
        {
          left: person.left,
          "--delay": person.delay,
        } as CSSProperties
      }
    >
      <svg
        viewBox="0 0 24 46"
        className="h-auto w-full overflow-visible drop-shadow-[0_2px_3px_rgba(11,31,26,0.22)]"
        aria-hidden="true"
      >
        <circle cx="12" cy="6.2" r="4.4" fill={person.skin} />
        <path
          d="M7.2 5.4C7.7 3 9.5 1.7 12 1.7s4.3 1.3 4.8 3.7c-1.5-.9-3.1-1.3-4.8-1.3s-3.3.4-4.8 1.3Z"
          fill="#26332f"
        />
        <rect
          x="5"
          y="11.6"
          width="14"
          height="19"
          rx="5.2"
          fill={person.color}
        />
        <rect
          x="7.3"
          y="29.4"
          width="4.1"
          height="14.4"
          rx="2"
          fill="#2b3a35"
        />
        <rect
          x="12.6"
          y="29.4"
          width="4.1"
          height="14.4"
          rx="2"
          fill="#2b3a35"
        />
        <rect
          x="7.5"
          y="42.8"
          width="4.6"
          height="2.6"
          rx="1.3"
          fill="#101816"
        />
        <rect
          x="12"
          y="42.8"
          width="4.6"
          height="2.6"
          rx="1.3"
          fill="#101816"
        />
        {person.bag ? (
          <>
            <rect
              x="18.6"
              y="26.8"
              width="4.4"
              height="6.6"
              rx="1.6"
              fill="#f5a524"
            />
            <path
              d="M19.6 26.8v-1.5a1.2 1.2 0 0 1 2.4 0v1.5"
              stroke="#b45309"
              strokeWidth="0.9"
              fill="none"
            />
          </>
        ) : null}
      </svg>
    </div>
  )
}

export function JourneyScene() {
  const reducedMotion = usePrefersReducedMotion()
  const [phase, setPhase] = useState<Phase>("arrive")

  useEffect(() => {
    if (reducedMotion) return

    const current = SEQUENCE.find((step) => step.id === phase)
    if (!current) return

    const timer = window.setTimeout(() => {
      const index = SEQUENCE.findIndex((step) => step.id === phase)
      setPhase(SEQUENCE[(index + 1) % SEQUENCE.length].id)
    }, current.duration)

    return () => window.clearTimeout(timer)
  }, [phase, reducedMotion])

  const displayPhase = reducedMotion ? "still" : phase
  const boarding = displayPhase === "board" || displayPhase === "still"
  const activeStep =
    displayPhase === "depart" ? 2 : displayPhase === "arrive" ? 0 : 1

  return (
    <div className="relative rounded-[1.8rem] border border-white/70 bg-white/55 p-2.5 shadow-[0_45px_90px_-45px_rgba(6,78,59,0.65)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
      <figure
        role="img"
        aria-label="Animated illustration of a Nazora Express coach pulling into a terminal, passengers boarding, and the bus continuing on its journey."
        data-phase={displayPhase}
        className="motion-scene relative aspect-[5/4] overflow-hidden rounded-[1.4rem] bg-white/40 select-none dark:bg-white/[0.02]"
        style={{ containerType: "inline-size" }}
      >
        {/* Sky */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#d9f2e9_0%,#e9f5ea_44%,#f8f0df_100%)] dark:bg-[linear-gradient(180deg,#061a16_0%,#08231d_46%,#0d2a23_100%)]" />

        {/* Sun */}
        <div
          className="sun absolute top-[8%] right-[9%] size-[24%]"
          aria-hidden="true"
        >
          <div className="absolute -inset-[24%] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.3),transparent_62%)] blur-xl dark:bg-[radial-gradient(circle,rgba(251,191,36,0.18),transparent_62%)]" />
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_32%,#fff8dc_0%,#fde68a_34%,#f6b93b_68%,rgba(246,185,59,0)_73%)] opacity-95 blur-[1px]" />
        </div>

        {/* Clouds */}
        <svg
          viewBox="0 0 120 34"
          aria-hidden="true"
          className="cloud absolute top-[13%] left-[5%] w-[27%] text-white/85 dark:text-white/[0.08]"
          fill="currentColor"
          style={{ animationDuration: "17s" }}
        >
          <ellipse cx="34" cy="24" rx="24" ry="10" />
          <ellipse cx="58" cy="16" rx="18" ry="12" />
          <ellipse cx="82" cy="24" rx="22" ry="9" />
        </svg>
        <svg
          viewBox="0 0 120 34"
          aria-hidden="true"
          className="cloud absolute top-[6%] left-[47%] w-[18%] text-white/70 dark:text-white/[0.06]"
          fill="currentColor"
          style={{ animationDuration: "22s", animationDelay: "-4s" }}
        >
          <ellipse cx="34" cy="24" rx="24" ry="10" />
          <ellipse cx="58" cy="16" rx="18" ry="12" />
          <ellipse cx="82" cy="24" rx="22" ry="9" />
        </svg>

        {/* Hills */}
        <svg
          viewBox="0 0 800 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[22%] h-[34%] w-full"
        >
          <path
            d="M0 190C120 120 210 150 320 178c110 27 200-48 320-28 70 12 120 30 160 20v50H0Z"
            className="fill-[#bfe3d0]/75 dark:fill-[#0c2c25]"
          />
          <path
            d="M0 210c140-42 250-14 380-10 140 4 230-28 420-4v24H0Z"
            className="fill-[#a3d5bd]/85 dark:fill-[#0a241e]"
          />
        </svg>

        {/* Roadside sign */}
        <div
          className="absolute right-[2%] bottom-[22%] z-10 hidden h-[22%] w-[10%] sm:block"
          aria-hidden="true"
        >
          <div className="absolute top-0 left-1/2 h-[76%] w-[2px] -translate-x-1/2 rounded-full bg-ink/25 dark:bg-white/25" />
          <div className="absolute top-0 left-1/2 grid size-[1.15rem] -translate-x-1/2 place-items-center rounded-full border-2 border-brand bg-white text-brand shadow-sm dark:bg-[#0d2a23]">
            <BusFront className="size-2.5" strokeWidth={2.2} />
          </div>
          <div className="absolute bottom-0 left-1/2 h-[3px] w-[70%] -translate-x-1/2 rounded-full bg-ink/20 dark:bg-white/20" />
        </div>

        {/* Terminal */}
        <div
          className="absolute bottom-[21%] left-[2.5%] z-10 h-[30%] w-[26%]"
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-0 h-1.5 rounded-full bg-[linear-gradient(90deg,#0f766e,#0d9488)] shadow-[0_4px_10px_rgba(6,78,59,0.35)]" />
          <div className="absolute top-1 left-2 h-full w-[3px] rounded-full bg-brand/35 dark:bg-brand/30" />
          <div className="absolute top-1 right-2 h-full w-[3px] rounded-full bg-brand/35 dark:bg-brand/30" />
          <div className="absolute top-[7px] left-1/2 -translate-x-1/2 rounded-b-md bg-[#064e40] px-2 py-0.5 text-[0.4rem] font-semibold tracking-[0.16em] whitespace-nowrap text-white/90 uppercase shadow-sm dark:bg-[#0d9488]">
            Nazora Stn.
          </div>
          <div className="absolute inset-x-3 bottom-0 h-[62%] rounded-t-md border border-brand/15 bg-white/35 backdrop-blur-[1px] dark:border-white/5 dark:bg-white/[0.04]" />

          {/* Bench */}
          <div className="absolute inset-x-5 bottom-[7%]">
            <div className="h-[3px] rounded-full bg-brand/35" />
            <div className="mx-1 mt-[2px] h-[2px] rounded-full bg-brand/20" />
            <div className="mt-[2px] flex justify-between px-1">
              <span className="h-1.5 w-[2px] rounded-full bg-brand/30" />
              <span className="h-1.5 w-[2px] rounded-full bg-brand/30" />
            </div>
          </div>
        </div>

        {/* Road */}
        <div className="absolute inset-x-0 bottom-0 h-[20%] bg-[linear-gradient(180deg,#47534f_0%,#2b3532_100%)] dark:bg-[linear-gradient(180deg,#0f211c_0%,#08130f_100%)]" />
        <div className="absolute inset-x-0 bottom-[20%] h-[3%] bg-[#e8dfcb] dark:bg-[#12312a]" />
        <div className="absolute inset-x-0 bottom-[20%] h-px bg-white/40 dark:bg-white/10" />

        {/* Lane markings */}
        <div className="road-dashes absolute inset-x-0 bottom-[6%] h-[2px] opacity-60" />

        {/* Speed lines */}
        <div
          className="speed-line absolute top-[82%] left-[4%] z-10 h-[2px] w-[13%] rounded-full bg-white/75 opacity-0 dark:bg-white/50"
          style={{ animationDelay: "0ms" }}
          aria-hidden="true"
        />
        <div
          className="speed-line absolute top-[86%] left-[9%] z-10 h-[2px] w-[8%] rounded-full bg-white/60 opacity-0 dark:bg-white/40"
          style={{ animationDelay: "140ms" }}
          aria-hidden="true"
        />
        <div
          className="speed-line absolute top-[90%] left-[3%] z-10 h-[2px] w-[16%] rounded-full bg-white/60 opacity-0 dark:bg-white/40"
          style={{ animationDelay: "280ms" }}
          aria-hidden="true"
        />

        {/* Waiting / boarding passengers */}
        {PASSENGERS.map((person) => (
          <Passenger key={person.left} person={person} />
        ))}

        {/* Bus */}
        <div className="bus absolute bottom-[14%] left-[38%] z-20 w-[56%]">
          <svg
            viewBox="0 0 320 130"
            fill="none"
            className="h-auto w-full drop-shadow-[0_20px_22px_rgba(6,78,59,0.3)] dark:drop-shadow-[0_22px_24px_rgba(0,0,0,0.55)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="nz-bus-body"
                x1="0"
                y1="24"
                x2="0"
                y2="100"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#12a08b" />
                <stop offset="0.48" stopColor="#0b7361" />
                <stop offset="1" stopColor="#064c3e" />
              </linearGradient>
              <linearGradient
                id="nz-bus-glass"
                x1="0"
                y1="34"
                x2="0"
                y2="68"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#e9fcf6" />
                <stop offset="1" stopColor="#a7e9d9" />
              </linearGradient>
            </defs>

            <ellipse
              cx="164"
              cy="118"
              rx="146"
              ry="6"
              fill="#0b1f1a"
              opacity="0.2"
            />

            <rect
              x="128"
              y="16.5"
              width="56"
              height="9"
              rx="4"
              fill="#0a5c4c"
              stroke="#043c31"
              strokeWidth="1.2"
            />

            <rect
              x="8"
              y="24"
              width="304"
              height="74"
              rx="17"
              fill="url(#nz-bus-body)"
              stroke="#043c31"
              strokeWidth="1.5"
            />
            <path
              d="M26 26.5H294"
              stroke="white"
              strokeOpacity="0.35"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <rect x="236" y="29" width="68" height="12" rx="3" fill="#062a24" />
            <text
              x="270"
              y="38"
              textAnchor="middle"
              fontSize="7"
              fontWeight="700"
              letterSpacing="1.4"
              fill="#fcd34d"
            >
              NAZORA
            </text>

            <g fill="url(#nz-bus-glass)">
              <rect x="72" y="40" width="46" height="26" rx="5" />
              <rect x="126" y="40" width="46" height="26" rx="5" />
              <rect x="180" y="40" width="46" height="26" rx="5" />
              <rect x="256" y="40" width="42" height="26" rx="5" />
            </g>

            <rect x="28" y="34" width="34" height="58" rx="7" fill="#05251f" />
            <rect
              x="31"
              y="37"
              width="28"
              height="50"
              rx="5"
              fill="#f6c565"
              className={cn(
                "transition-opacity duration-700",
                boarding ? "opacity-95" : "opacity-0"
              )}
            />
            <rect
              x="30.5"
              y="35.5"
              width="30"
              height="55"
              rx="6"
              fill="url(#nz-bus-glass)"
              stroke="#0a5c4c"
              strokeWidth="1"
              className={cn(
                "transition-transform duration-700 ease-out",
                boarding ? "scale-x-0" : "scale-x-100"
              )}
              style={{
                transformBox: "fill-box",
                transformOrigin: "left center",
              }}
            />

            <path d="M8 84H312" stroke="#f5a524" strokeWidth="4" />
            <text
              x="196"
              y="78"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="2.2"
              fill="rgba(255,255,255,0.72)"
            >
              NAZORA EXPRESS
            </text>

            <circle cx="306" cy="76" r="3.5" fill="#fde68a" />
            <circle cx="306" cy="76" r="7" fill="#fde68a" opacity="0.25" />
            <rect
              x="9"
              y="72"
              width="4"
              height="10"
              rx="2"
              fill="#f87171"
              opacity="0.9"
            />

            <g className="wheel">
              <circle
                cx="86"
                cy="98"
                r="15"
                fill="#101816"
                stroke="#2d3a36"
                strokeWidth="3"
              />
              <circle cx="86" cy="98" r="6.5" fill="#cfd6d1" />
              <path
                d="M86 92.5v11M80.5 98h11M82.2 94.2l7.6 7.6M89.8 94.2l-7.6 7.6"
                stroke="#8b9893"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
            <g className="wheel">
              <circle
                cx="262"
                cy="98"
                r="15"
                fill="#101816"
                stroke="#2d3a36"
                strokeWidth="3"
              />
              <circle cx="262" cy="98" r="6.5" fill="#cfd6d1" />
              <path
                d="M262 92.5v11M256.5 98h11M258.2 94.2l7.6 7.6M265.8 94.2l-7.6 7.6"
                stroke="#8b9893"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        {/* Corner labels */}
        <div
          className="absolute top-3 left-3 z-30 flex items-center gap-1.5 rounded-full border border-white/60 bg-white/75 px-2.5 py-1 text-[10px] font-medium text-ink shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#0b1a16]/75"
          aria-hidden="true"
        >
          <BusFront className="size-3 text-brand" strokeWidth={2.2} />
          Nazora One · AC Sleeper
        </div>
        <div
          className="absolute top-3 right-3 z-30 flex items-center gap-1.5 rounded-full border border-white/60 bg-white/75 px-2.5 py-1 text-[10px] font-medium text-ink shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#0b1a16]/75"
          aria-hidden="true"
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
          </span>
          On time
        </div>
      </figure>

      {/* Journey timeline */}
      <div
        className="flex items-center gap-3 px-3 pt-3 pb-1.5"
        aria-hidden="true"
      >
        <div className="flex flex-1 items-center gap-2">
          {TIMELINE.map((step, index) => (
            <div
              key={step.id}
              className="flex flex-1 items-center gap-2 last:flex-none"
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "size-1.5 rounded-full transition-colors duration-500",
                    index <= activeStep ? "bg-brand" : "bg-ink/20"
                  )}
                />
                <span
                  className={cn(
                    "text-[10px] font-medium whitespace-nowrap transition-colors duration-500",
                    index === activeStep ? "text-ink" : "text-ink-soft"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < TIMELINE.length - 1 ? (
                <span
                  className={cn(
                    "h-px flex-1 rounded-full transition-colors duration-700",
                    index < activeStep ? "bg-brand/60" : "bg-ink/15"
                  )}
                />
              ) : null}
            </div>
          ))}
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-ink/5 px-2 py-0.5 text-[10px] font-medium text-ink-soft dark:bg-white/10">
          <Clock3 className="size-3" />
          4h 20m
        </span>
      </div>
    </div>
  )
}
