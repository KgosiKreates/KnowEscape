"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, BookOpenCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { getApiError, LEARN_API_URL, saveSession } from "@/util/lms-api"

type Option = [value: string, label: string]

const options: Record<string, Option[]> = {
  alternative_id_type: [
    ["527", "Passport / foreign ID"], ["533", "None"], ["565", "Refugee ID"],
    ["538", "Work permit"], ["540", "Birth certificate"], ["570", "Alternate ID to national ID"],
  ],
  equity_code: [["BA", "Black African"], ["BC", "Coloured"], ["BI", "Indian / Asian"], ["Oth", "Other"], ["U", "Unknown"], ["Wh", "White"]],
  nationality_code: [
    ["U", "Unspecified"], ["SA", "South Africa"], ["SDC", "SADC except South Africa"], ["NAM", "Namibia"], ["BOT", "Botswana"],
    ["ZIM", "Zimbabwe"], ["ANG", "Angola"], ["MOZ", "Mozambique"], ["LES", "Lesotho"], ["SWA", "Eswatini"], ["MAL", "Malawi"],
    ["ZAM", "Zambia"], ["MAU", "Mauritius"], ["TAN", "Tanzania"], ["SEY", "Seychelles"], ["ZAI", "Zaire"], ["ROA", "Rest of Africa"],
    ["EUR", "European countries"], ["AIS", "Asian countries"], ["NOR", "North American countries"], ["SOU", "Central and South American countries"],
    ["AUS", "Australia / Oceania"], ["OOC", "Other / rest of Oceania"], ["NOT", "Not applicable: institution"],
  ],
  home_language_code: [
    ["Eng", "English"], ["Afr", "Afrikaans"], ["Oth", "Other"], ["SASL", "South African Sign Language"], ["Sep", "sePedi"], ["Ses", "seSotho"],
    ["Set", "seTswana"], ["Swa", "siSwati"], ["Tsh", "tshiVenda"], ["Xho", "isiXhosa"], ["Xit", "xiTsonga"], ["Zul", "isiZulu"], ["Nde", "isiNdebele"],
  ],
  gender: [["M", "Male"], ["F", "Female"]],
  citizen_resident_status: [["SA", "South African"], ["O", "Other"], ["D", "Dual citizenship"], ["PR", "Permanent resident"], ["U", "Unknown"]],
  socioeconomic_status_code: [
    ["01", "Employed"], ["02", "Unemployed, looking for work"], ["03", "Not working or looking"], ["04", "Home-maker"], ["06", "Scholar / student"],
    ["07", "Pensioner / retired"], ["08", "Disabled and not working"], ["09", "Not working and not wishing to work"], ["10", "Not working: other"],
    ["97", "Not applicable: under 15"], ["98", "Not applicable: institution"], ["U", "Unspecified"],
  ],
  disability_status_code: [
    ["N", "None"], ["01", "Sight"], ["02", "Hearing"], ["03", "Communication"], ["04", "Physical"], ["05", "Intellectual"],
    ["06", "Emotional"], ["07", "Multiple"], ["09", "Disabled, unspecified"],
  ],
  disability_rating: [
    ["01", "No difficulty"], ["02", "Some difficulty"], ["03", "A lot of difficulty"], ["04", "Cannot do at all"],
    ["06", "Cannot yet be determined"], ["60", "May be part of multiple difficulties"], ["70", "May have difficulty"], ["80", "Former difficulty, none now"],
  ],
  immigrant_status: [["01", "Immigrant"], ["02", "Refugee"], ["03", "South African citizen"]],
  title: [["Mr", "Mr"], ["Mrs", "Mrs"], ["Ms", "Ms"], ["Miss", "Miss"], ["Dr", "Dr"], ["Prof", "Prof"]],
  province_code: [["1", "Western Cape"], ["2", "Eastern Cape"], ["3", "Northern Cape"], ["4", "Free State"], ["5", "KwaZulu-Natal"], ["6", "North West"], ["7", "Gauteng"], ["8", "Mpumalanga"], ["9", "Limpopo"], ["N", "South Africa: unspecified"], ["X", "Outside South Africa"]],
  popi_act_agree: [["Yes", "I agree"], ["No", "I do not agree"]],
}

const profileKeys = [
  "national_id", "learner_alternate_id", "alternative_id_type", "equity_code", "nationality_code",
  "home_language_code", "gender", "citizen_resident_status", "socioeconomic_status_code",
  "disability_status_code", "disability_rating", "immigrant_status", "last_name", "first_name",
  "middle_name", "title", "birth_date", "home_address_1", "home_address_2", "home_address_3",
  "postal_address_1", "postal_address_2", "postal_address_3", "home_postal_code", "postal_postal_code",
  "phone", "cell", "fax", "province_code", "statssa_area_code", "popi_act_agree", "popi_act_date",
] as const

const initialValues: Record<string, string> = {
  email: "", password: "", password_confirm: "",
  national_id: "", learner_alternate_id: "", alternative_id_type: "527", equity_code: "U",
  nationality_code: "SA", home_language_code: "Eng", gender: "", citizen_resident_status: "SA",
  socioeconomic_status_code: "U", disability_status_code: "N", disability_rating: "",
  immigrant_status: "03", last_name: "", first_name: "", middle_name: "", title: "",
  birth_date: "", home_address_1: "", home_address_2: "", home_address_3: "", postal_address_1: "",
  postal_address_2: "", postal_address_3: "", home_postal_code: "", postal_postal_code: "",
  phone: "", cell: "", fax: "", province_code: "", statssa_area_code: "", popi_act_agree: "",
  popi_act_date: "",
}

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <div><span className="lms-field-label">{label}</span>{children}{hint && <p className="mt-1.5 text-xs leading-5 text-neutral-500">{hint}</p>}</div>
}

export default function RegistrationForm() {
  const router = useRouter()
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  function update(name: string, value: string) {
    setValues((current) => ({
      ...current,
      [name]: value,
      ...(name === "disability_status_code" && value === "N" ? { disability_rating: "" } : {}),
      ...(name === "popi_act_agree" && value === "No" ? { popi_act_date: "" } : {}),
      ...(name === "national_id" && value && !current.learner_alternate_id ? { alternative_id_type: "533" } : {}),
    }))
  }

  function textField(name: string, label: string, type = "text", required = true, hint?: string) {
    return (
      <Field key={name} label={label} hint={hint}>
        <Input
          id={name}
          name={name}
          type={type}
          value={values[name] ?? ""}
          onChange={(event) => update(name, event.target.value)}
          required={required}
          minLength={name === "password" || name === "password_confirm" ? 8 : undefined}
          autoComplete={name === "email" ? "email" : name.startsWith("password") ? "new-password" : undefined}
          inputMode={name === "national_id" || name.endsWith("postal_code") ? "numeric" : undefined}
          className="lms-control"
        />
      </Field>
    )
  }

  function selectField(name: string, label: string, choices: Option[], required = true, blankLabel?: string) {
    return (
      <Field key={name} label={label}>
        <select
          id={name}
          name={name}
          value={values[name] ?? ""}
          onChange={(event) => update(name, event.target.value)}
          required={required}
          className="lms-control lms-select"
        >
          <option value="">{blankLabel ?? "Select an option"}</option>
          {choices.map((choice) => {
            const [value, text] = choice
            return <option key={value} value={value}>{text}</option>
          })}
        </select>
      </Field>
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setSubmitting(true)

    const profile = Object.fromEntries(profileKeys.map((key) => [key, values[key]]))
    try {
      const response = await fetch(`${LEARN_API_URL}/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: values.email, password: values.password, password_confirm: values.password_confirm, profile }),
      })

      if (!response.ok) {
        setError(await getApiError(response))
        return
      }

      const result = await response.json()
      saveSession(result.access, result.refresh)
      router.replace("/learn/dashboard")
    } catch {
      setError("We couldn’t reach the learning portal. Check your connection and try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Link href="/learn/login" className="inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"><ArrowLeft size={16} /> Back to sign in</Link>
      <div className="mb-8 mt-8 flex items-start gap-4">
        <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-xl bg-[#ff7400]/15 text-[#ff8b2e]"><BookOpenCheck size={22} /></span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff9b4a]">Knowescape Learn</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Create your learner account</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">Add your details to set up your learning account and learner record.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="border-white/10 bg-[#262626] text-white">
          <CardHeader><CardTitle className="text-lg">Account details</CardTitle><CardDescription className="text-neutral-400">Use this email address when you sign in.</CardDescription></CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            {textField("email", "Email address", "email")}
            {textField("password", "Password", "password", true, "Use at least 8 characters and avoid common passwords.")}
            {textField("password_confirm", "Confirm password", "password")}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-[#262626] text-white">
          <CardHeader><CardTitle className="text-lg">Personal and identity details</CardTitle><CardDescription className="text-neutral-400">Your details are used for your learner record.</CardDescription></CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {textField("first_name", "First name")}
            {textField("middle_name", "Middle name", "text", false)}
            {textField("last_name", "Last name")}
            {selectField("title", "Title", options.title)}
            {textField("birth_date", "Date of birth", "date")}
            {textField("national_id", "South African ID number", "text", false, "If you do not have a national ID, provide an alternate ID below.")}
            {textField("learner_alternate_id", "Alternate ID", "text", false, "Required when no national ID is provided.")}
            {selectField("alternative_id_type", "Alternate ID type", options.alternative_id_type)}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-[#262626] text-white">
          <CardHeader><CardTitle className="text-lg">Learner information</CardTitle><CardDescription className="text-neutral-400">Select the options that match your records.</CardDescription></CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {selectField("equity_code", "Equity", options.equity_code)}
            {selectField("nationality_code", "Nationality", options.nationality_code)}
            {selectField("home_language_code", "Home language", options.home_language_code)}
            {selectField("gender", "Gender", options.gender)}
            {selectField("citizen_resident_status", "Citizenship / residency", options.citizen_resident_status)}
            {selectField("socioeconomic_status_code", "Employment status", options.socioeconomic_status_code)}
            {selectField("disability_status_code", "Disability status", options.disability_status_code)}
            {selectField("disability_rating", "Disability rating", options.disability_rating, values.disability_status_code !== "N", "Required when a disability is selected.")}
            {selectField("immigrant_status", "Immigrant status", options.immigrant_status)}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-[#262626] text-white">
          <CardHeader><CardTitle className="text-lg">Contact and address</CardTitle><CardDescription className="text-neutral-400">Provide both home and postal address details.</CardDescription></CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {textField("phone", "Telephone", "tel", false)}
            {textField("cell", "Cellphone", "tel", false)}
            {textField("fax", "Fax", "tel", false)}
            {textField("home_address_1", "Home address line 1")}
            {textField("home_address_2", "Home address line 2")}
            {textField("home_address_3", "Home address line 3", "text", false)}
            {textField("home_postal_code", "Home postal code", "text", true, "Four digits.")}
            {textField("postal_address_1", "Postal address line 1")}
            {textField("postal_address_2", "Postal address line 2")}
            {textField("postal_address_3", "Postal address line 3", "text", false)}
            {textField("postal_postal_code", "Postal postal code", "text", true, "Four digits.")}
            {selectField("province_code", "Province", options.province_code)}
            {textField("statssa_area_code", "Stats SA area code", "text", true, "Use the area code provided by your training administrator.")}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-[#262626] text-white">
          <CardHeader><CardTitle className="text-lg">Privacy consent</CardTitle><CardDescription className="text-neutral-400">Record your POPIA consent decision.</CardDescription></CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            {selectField("popi_act_agree", "POPIA consent", options.popi_act_agree)}
            {textField("popi_act_date", "Consent date", "date", values.popi_act_agree === "Yes")}
          </CardContent>
        </Card>

        {error && <p className="rounded-md border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-200" role="alert">{error}</p>}
        <div className="flex flex-col-reverse items-stretch justify-between gap-4 pb-8 sm:flex-row sm:items-center">
          <p className="text-xs leading-5 text-neutral-500">Your account will be created with the Learner role.</p>
          <Button type="submit" size="lg" disabled={submitting} className="h-11 bg-[#ff7400] px-6 text-[#1e1e1e] hover:bg-[#ff8b2e]">
            {submitting ? "Creating account…" : "Create learner account"}<ArrowRight size={16} />
          </Button>
        </div>
      </form>
    </main>
  )
}
