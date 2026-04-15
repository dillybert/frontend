import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/restaurant/$restaurantID/menu')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/restaurant/$restaurantID/menu"!</div>
}
