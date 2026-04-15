import { createFileRoute } from "@tanstack/react-router"
import { Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/restaurant")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="px-4">
      <Outlet />
    </div>
  )
}
