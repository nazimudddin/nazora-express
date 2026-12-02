"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowUpRight,
  ChevronRight,
  Menu,
  X,
  User,
  LayoutDashboard,
  LogOut,
  ChevronDown,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { NazoraLogo } from "./brand"

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Routes", href: "#routes" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const

export function Navbar() {
  const router = useRouter()

  const { data: session, isPending } = authClient.useSession()

  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState(false)

  const user = session?.user

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        setDropdown(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)")
    const onChange = () => query.matches && setOpen(false)

    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  const handleSignOut = async () => {
    await authClient.signOut()
    setDropdown(false)
    setOpen(false)
    router.push("/")
    router.refresh()
  }

  const AuthButtons = ({ mobile = false }: { mobile?: boolean }) => {
    if (isPending) return null

    if (!user) {
      return (
        <>
          <Link
            href="/sign-in"
            onClick={() => setOpen(false)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink",
              mobile && "flex items-center justify-center rounded-xl border border-ink/10"
            )}
          >
            Log in
          </Link>

          <Link
            href="/sign-up"
            onClick={() => setOpen(false)}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(120deg,#0d9488,#065f46)] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5",
              mobile && "rounded-xl"
            )}
          >
            Sign up <ArrowUpRight className="size-3.5" />
          </Link>
        </>
      )
    }

    return (
      <div className="relative">
        <button
          onClick={() => setDropdown(!dropdown)}
          className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 p-1.5 pr-3 transition hover:bg-white dark:border-white/10 dark:bg-white/5"
        >
          {user.image ? (
            <img
              src={user.image}
              alt={user.name}
              className="size-9 rounded-full object-cover"
            />
          ) : (
            <div className="grid size-9 place-items-center rounded-full bg-brand/10 text-brand">
              <User className="size-5" />
            </div>
          )}

          <span className="max-w-24 truncate text-sm font-semibold text-ink">
            {user.name}
          </span>

          <ChevronDown className="size-4 text-ink-soft" />
        </button>

        {dropdown && (
          <div className="absolute right-0 top-full z-50 mt-3 w-56 rounded-2xl border border-ink/10 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-[#0b1a16]">
            <div className="border-b border-ink/10 px-3 py-3">
              <p className="truncate text-sm font-semibold text-ink">
                {user.name}
              </p>
              <p className="truncate text-xs text-ink-soft">
                {user.email}
              </p>
            </div>

            <Link
              href="/dashboard"
              onClick={() => setDropdown(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-ink-soft transition hover:bg-ink/5 hover:text-ink"
            >
              <LayoutDashboard className="size-4" />
              Dashboard
            </Link>

            <Link
              href="/profile"
              onClick={() => setDropdown(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-ink-soft transition hover:bg-ink/5 hover:text-ink"
            >
              <User className="size-4" />
              Profile
            </Link>

            <button
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-500 transition hover:bg-red-50"
            >
              <LogOut className="size-4" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "relative mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border px-3.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "h-14 border-ink/10 bg-white/85 shadow-[0_18px_45px_-26px_rgba(6,78,59,0.55)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1a16]/85"
            : "h-16 border-white/60 bg-white/55 shadow-[0_10px_35px_-24px_rgba(6,78,59,0.45)] backdrop-blur-md dark:border-white/5 dark:bg-[#0b1a16]/55"
        )}
      >
        <Link href="/" aria-label="Nazora Express Home">
          <NazoraLogo className="transition-transform duration-300 hover:-translate-y-0.5" />
        </Link>

        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "group relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                index === 0 ? "text-ink" : "text-ink-soft hover:text-ink"
              )}
            >
              {link.label}
              <span className="absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 bg-[linear-gradient(90deg,var(--brand),var(--sun))] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <AuthButtons />
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded-xl border border-ink/10 bg-white/60 text-ink lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "absolute inset-x-3 top-full z-50 overflow-visible transition-all duration-300 sm:inset-x-5 lg:hidden",
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        )}
      >
        <div className="mt-2 rounded-2xl border border-ink/10 bg-white/95 p-3 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1a16]/95">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium text-ink-soft hover:bg-ink/5"
              >
                {link.label}
                <ChevronRight className="size-4 opacity-50" />
              </a>
            ))}
          </nav>

          <div className="mt-2 flex flex-col gap-2 border-t border-ink/10 pt-3">
            <AuthButtons mobile />
          </div>
        </div>
      </div>
    </header>
  )
}