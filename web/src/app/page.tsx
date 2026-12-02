import { Hero } from "@/components/site/hero"
import { Navbar } from "@/components/site/navbar"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-ivory">
      <Navbar />
      <main className="flex-1">
        <Hero />
      </main>
    </div>
  )
}
