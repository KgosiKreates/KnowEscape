import type { Metadata } from "next"

import Dashboard from "@/components/lms/Dashboard"

export const metadata: Metadata = {
  title: "Learner dashboard · Knowescape Learn",
  description: "Your Knowescape Learn learner dashboard.",
}

export default function LearnerDashboardPage() {
  return <Dashboard />
}
