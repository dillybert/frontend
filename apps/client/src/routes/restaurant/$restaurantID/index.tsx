import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/restaurant/$restaurantID/")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/restaurant/$restaurantID12/"!</div>
}
