const configuredApiRoot = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "")
const apiRoot = configuredApiRoot || "http://127.0.0.1:8000"

export const LEARN_API_URL = `${apiRoot}/learn`

export async function getApiError(response: Response) {
  const body = await response.json().catch(() => null)
  if (!body) return `Request failed (${response.status}). Please try again.`
  if (typeof body.detail === "string") return body.detail

  const messages: string[] = []
  const collect = (value: unknown) => {
    if (typeof value === "string") messages.push(value)
    else if (Array.isArray(value)) value.forEach(collect)
    else if (value && typeof value === "object") Object.values(value).forEach(collect)
  }
  collect(body)

  return messages.length ? messages.join(" ") : `Request failed (${response.status}). Please try again.`
}

export function saveSession(access: string, refresh: string) {
  sessionStorage.setItem("knowescape.access", access)
  sessionStorage.setItem("knowescape.refresh", refresh)
}
