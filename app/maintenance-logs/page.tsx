import { redirect } from "next/navigation"

// Old URL kept alive for links and search results. Fork has no Equipment since December 2026:
// /sops is where a machine's care is now: checklists on shifts, and repair requests.
export default function MaintenanceLogsRedirect() {
  redirect("/sops")
}
