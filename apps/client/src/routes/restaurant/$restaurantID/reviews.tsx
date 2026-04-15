import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/restaurant/$restaurantID/reviews')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/restaurant/$restaurantID/reviews"!</div>
}
