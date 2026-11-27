import type { ReactNode } from "react"

import "./lms.css"

export default function LearnLayout({ children }: { children: ReactNode }) {
  return <div className="lms-root dark">{children}</div>
}
