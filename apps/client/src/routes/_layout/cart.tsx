import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_layout/cart")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_layout/cart"!</div>
}
