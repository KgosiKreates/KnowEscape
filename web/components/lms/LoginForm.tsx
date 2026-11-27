"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, BookOpenCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { getApiError, LEARN_API_URL, saveSession } from "@/util/lms-api"

export default function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setSubmitting(true)

    try {
      const response = await fetch(`${LEARN_API_URL}/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        setError(await getApiError(response))
        return
      }

      const tokens = await response.json()
      saveSession(tokens.access, tokens.refresh)
      router.replace("/learn/dashboard")
    } catch {
      setError("We couldn’t reach the learning portal. Check your connection and try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-12 px-5 py-10 md:px-8 lg:grid-cols-[1fr_26rem] lg:gap-20">
      <section className="hidden lg:block">
        <Link href="/" className="mb-16 inline-flex items-center gap-3 text-sm text-neutral-300 transition hover:text-white">
          <span className="grid size-10 place-items-center rounded-xl bg-[#ff7400] text-[#1e1e1e]"><BookOpenCheck size={21} /></span>
          <span className="font-semibold tracking-[0.18em]">KNOWESCAPE <span className="text-[#ff7400]">LEARN</span></span>
        </Link>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#ff9b4a]">Your learning space</p>
        <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-tight text-white xl:text-6xl">
          Build skills.<br />Move forward.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-neutral-400">
          Sign in to continue your Knowescape training, access learning materials, and keep your progress in one place.
        </p>
        <div className="mt-10 h-px w-28 bg-[#ff7400]" />
      </section>

      <Card className="w-full border-white/10 bg-[#262626] text-white shadow-2xl shadow-black/30">
        <CardHeader className="gap-2 px-6 pt-7 sm:px-8 sm:pt-8">
          <div className="mb-4 grid size-11 place-items-center rounded-xl bg-[#ff7400]/15 text-[#ff8b2e] lg:hidden"><BookOpenCheck size={22} /></div>
          <CardTitle className="text-2xl font-semibold tracking-tight">Welcome back</CardTitle>
          <CardDescription className="text-neutral-400">Sign in to your learner account.</CardDescription>
        </CardHeader>
        <CardContent className="px-6 pb-7 sm:px-8 sm:pb-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="login-email" className="lms-field-label">Email address</label>
              <Input id="login-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="h-11 border-white/15 bg-[#1e1e1e] text-white placeholder:text-neutral-500" />
            </div>
            <div>
              <label htmlFor="login-password" className="lms-field-label">Password</label>
              <Input id="login-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="h-11 border-white/15 bg-[#1e1e1e] text-white placeholder:text-neutral-500" />
            </div>
            {error && <p className="rounded-md border border-red-400/25 bg-red-400/10 px-3 py-2.5 text-sm text-red-200" role="alert">{error}</p>}
            <Button type="submit" size="lg" disabled={submitting} className="h-11 w-full bg-[#ff7400] text-[#1e1e1e] hover:bg-[#ff8b2e]">
              {submitting ? "Signing in…" : "Sign in"}<ArrowRight size={16} />
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-neutral-400">
            New to Knowescape Learn?{" "}
            <Link href="/learn/register" className="font-medium text-[#ff9b4a] underline-offset-4 hover:underline">Create an account</Link>
          </p>
          <Link href="/" className="mt-6 block text-center text-xs text-neutral-500 transition hover:text-neutral-300">Back to Knowescape Consulting</Link>
        </CardContent>
      </Card>
    </main>
  )
}
