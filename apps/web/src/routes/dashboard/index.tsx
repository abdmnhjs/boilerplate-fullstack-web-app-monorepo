import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/dashboard/")({
  component: DashboardHome,
})

function DashboardHome() {
  return (
    <div className="flex min-h-svh flex-col p-6">
      <p className="text-sm font-medium">Welcome.</p>
    </div>
  )
}
