"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  BookOpen,
  BookOpenCheck,
  ChevronRight,
  CircleHelp,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  UserRound,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LEARN_API_URL } from "@/util/lms-api"

type Learner = {
  email: string
  first_name: string
  last_name: string
  roles: string[]
  display_first_name: string
  profile_picture: string | null
}

function LearnerAvatar({ learner, className }: { learner: Learner; className: string }) {
  const initials = `${learner.first_name.charAt(0)}${learner.last_name.charAt(0)}`.toUpperCase() || "L"

  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#303030] text-xs font-semibold text-[#ff9b4a] ${className}`}>
      {learner.profile_picture ? (
        <img src={learner.profile_picture} alt={`${learner.display_first_name || "Learner"} profile`} referrerPolicy="no-referrer" className="size-full object-cover" />
      ) : initials}
    </span>
  )
}

export default function Dashboard() {
  const router = useRouter()
  const [learner, setLearner] = useState<Learner | null>(null)
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const access = sessionStorage.getItem("knowescape.access")
    if (!access) {
      router.replace("/learn/login")
      return
    }

    const headers = { Authorization: `Bearer ${access}` }
    Promise.all([
      fetch(`${LEARN_API_URL}/me/`, { headers }),
      fetch(`${LEARN_API_URL}/me/summary/`, { headers }),
    ])
      .then(async ([accountResponse, summaryResponse]) => {
        if (!accountResponse.ok || !summaryResponse.ok) throw new Error("Your session has expired.")
        const [account, summary] = await Promise.all([accountResponse.json(), summaryResponse.json()])
        setLearner({
          email: account.email,
          first_name: account.first_name,
          last_name: account.last_name,
          roles: account.roles,
          display_first_name: summary.first_name,
          profile_picture: summary.profile_picture,
        })
      })
      .catch(() => {
        sessionStorage.removeItem("knowescape.access")
        sessionStorage.removeItem("knowescape.refresh")
        router.replace("/learn/login")
      })
      .finally(() => setLoading(false))
  }, [router])

  function signOut() {
    sessionStorage.removeItem("knowescape.access")
    sessionStorage.removeItem("knowescape.refresh")
    router.replace("/learn/login")
  }

  if (loading || !learner) {
    return <main className="lms-dashboard grid h-full min-h-0 place-items-center overflow-hidden px-5 text-sm text-neutral-400">Loading your learner account…</main>
  }

  const displayName = learner.display_first_name || "there"

  return (
    <div className="lms-dashboard flex h-full min-h-0 overflow-hidden bg-[#1e1e1e] text-neutral-100">
      {menuOpen && <button type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />}

      <aside className={`${menuOpen ? "fixed inset-y-0 left-0 z-50 flex" : "hidden"} h-full min-h-0 w-[17rem] shrink-0 flex-col overflow-y-auto overscroll-contain border-r border-white/8 bg-[#191919] lg:static lg:flex`}>
        <Link href="/learn/dashboard" onClick={() => setMenuOpen(false)} className="flex h-[4.5rem] shrink-0 items-center gap-3 border-b border-white/8 px-6">
          <span className="grid size-9 place-items-center rounded-xl bg-[#ff7400] text-[#1e1e1e]"><BookOpenCheck size={19} /></span>
          <span className="text-sm font-semibold tracking-wide text-white">Knowescape <span className="text-[#ff8b2e]">Learn</span></span>
        </Link>

        <div className="px-4 pt-7">
          <p className="px-3 pb-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-neutral-600">Workspace</p>
          <nav aria-label="Learner workspace" className="space-y-1">
            <Link href="/learn/dashboard" onClick={() => setMenuOpen(false)} aria-current="page" className="flex h-10 items-center gap-3 rounded-lg bg-[#ff7400]/12 px-3 text-sm font-medium text-[#ff9b4a] ring-1 ring-inset ring-[#ff7400]/15">
              <LayoutDashboard size={17} /> Overview
            </Link>
            <div aria-disabled="true" className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-neutral-600">
              <BookOpen size={17} /> My learning <span className="ml-auto rounded bg-white/5 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wide">Soon</span>
            </div>
          </nav>
        </div>

        <div className="mt-auto shrink-0 border-t border-white/8 p-4">
          <Link href="/" className="mb-4 flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-neutral-500 transition hover:bg-white/5 hover:text-neutral-300">
            <CircleHelp size={15} /> Knowescape Consulting
          </Link>
          <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] p-3">
            <LearnerAvatar learner={learner} className="size-9" />
            <span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium text-neutral-200">{learner.first_name} {learner.last_name}</span><span className="block truncate text-[0.68rem] text-neutral-500">{learner.email}</span></span>
            <GraduationCap size={16} className="shrink-0 text-neutral-600" />
          </div>
        </div>
      </aside>

      <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <header className="z-30 flex h-[4.5rem] shrink-0 items-center justify-between border-b border-white/8 bg-[#1e1e1e]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <Button variant="ghost" size="icon" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setMenuOpen((open) => !open)} className="text-neutral-400 hover:bg-white/5 hover:text-white lg:hidden">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </Button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 truncate text-sm">
              <span className="hidden text-neutral-500 sm:inline">Learn</span>
              <ChevronRight size={15} className="hidden text-neutral-700 sm:inline" />
              <span className="truncate font-medium text-neutral-200" aria-current="page">Overview</span>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-neutral-500 sm:inline">Learner workspace</span>
            <LearnerAvatar learner={learner} className="size-8 border border-white/10 text-[0.68rem]" />
            <Button variant="outline" size="sm" onClick={signOut} className="border-white/10 bg-transparent text-neutral-300 hover:bg-white/5 hover:text-white"><LogOut size={15} /><span className="hidden sm:inline">Sign out</span></Button>
          </div>
        </header>

        <main className="mx-auto min-h-0 w-full max-w-7xl flex-1 overflow-y-auto overscroll-contain px-4 py-8 sm:px-7 sm:py-10 lg:px-10">
          <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-neutral-500">Your learning workspace</p>
              <h1 className="mt-2 text-3xl tracking-tight text-white sm:text-[2.15rem]">Welcome back, <span className="text-[#ff9b4a]">{displayName}</span></h1>
              <p className="mt-2 text-sm text-neutral-500">Pick up where you left off or check your learner account.</p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1.5 text-xs text-emerald-300/90">
              <span className="size-1.5 rounded-full bg-emerald-400" /> Account active
            </div>
          </section>

          <section className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(18rem,0.8fr)]">
            <Card className="overflow-hidden border-white/8 bg-[#242424] text-white shadow-lg shadow-black/10">
              <CardContent className="relative flex min-h-[17rem] flex-col justify-between overflow-hidden p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-12 -top-20 size-64 rounded-full border border-[#ff7400]/10 bg-[#ff7400]/[0.035]" />
                <div className="pointer-events-none absolute -right-2 -top-10 size-44 rounded-full border border-[#ff7400]/10" />
                <div className="relative">
                  <span className="mb-5 grid size-10 place-items-center rounded-xl bg-[#ff7400]/12 text-[#ff9b4a]"><BookOpenCheck size={19} /></span>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">Learning overview</p>
                  <h2 className="mt-2 text-2xl text-white">Your courses will live here</h2>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-neutral-400">When your facilitator assigns a course, you’ll find lessons, assessments, and your progress in this space.</p>
                </div>
                <div className="relative mt-8 flex items-center gap-3 rounded-xl border border-white/8 bg-black/15 px-4 py-3">
                  <span className="grid size-8 place-items-center rounded-lg bg-white/5 text-neutral-500"><BookOpen size={15} /></span>
                  <span className="text-xs text-neutral-500">No course assignments yet</span>
                </div>
              </CardContent>
            </Card>

            <Card id="learner-profile" className="border-white/8 bg-[#242424] text-white shadow-lg shadow-black/10">
              <CardHeader className="border-b border-white/6 px-5 py-4">
                <CardTitle className="flex items-center gap-2 text-base"><UserRound size={16} className="text-[#ff9b4a]" /> Learner account</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 px-5 py-5 text-sm">
                <div><p className="text-xs text-neutral-500">Full name</p><p className="mt-1 text-neutral-200">{learner.first_name} {learner.last_name}</p></div>
                <div><p className="text-xs text-neutral-500">Email</p><p className="mt-1 break-all text-neutral-200">{learner.email}</p></div>
                <div><p className="text-xs text-neutral-500">Account role</p><p className="mt-1 inline-flex rounded-md border border-[#ff7400]/15 bg-[#ff7400]/[0.06] px-2 py-1 text-xs text-[#ff9b4a]">{learner.roles.join(", ") || "Learner"}</p></div>
                <div className="border-t border-white/6 pt-4">
                  <p className="text-xs leading-5 text-neutral-500">Your learner details are connected to your Knowescape account.</p>
                </div>
              </CardContent>
            </Card>
          </section>

          <footer className="flex flex-col gap-2 border-t border-white/6 pt-5 text-xs text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
            <span>Knowescape Learn</span>
            <Link href="/contact" className="transition hover:text-neutral-400">Need help? Contact Knowescape</Link>
          </footer>
        </main>
      </div>
    </div>
  )
}
