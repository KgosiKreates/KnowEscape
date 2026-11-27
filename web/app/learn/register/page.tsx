import type { Metadata } from "next"

import RegistrationForm from "@/components/lms/RegistrationForm"

export const metadata: Metadata = {
  title: "Create an account · Knowescape Learn",
  description: "Create your Knowescape Learn learner account.",
}

export default function LearnerRegistrationPage() {
  return <RegistrationForm />
}
