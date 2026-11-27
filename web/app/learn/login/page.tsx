import type { Metadata } from "next"

import LoginForm from "@/components/lms/LoginForm"

export const metadata: Metadata = {
  title: "Sign in · Knowescape Learn",
  description: "Sign in to your Knowescape Learn account.",
}

export default function LearnLoginPage() {
  return <LoginForm />
}
