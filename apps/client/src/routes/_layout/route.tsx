// routes/_layout.tsx
import { BottomNavigation } from "@/components/bottom-navigation"
import {
  createFileRoute,
  Outlet,
  useElementScrollRestoration,
} from "@tanstack/react-router"
import { useRef } from "react"

export const Route = createFileRoute("/_layout")({
  component: RouteComponent,
})

function RouteComponent() {
  const scrollableDivRef = useRef<HTMLDivElement>(null)
  const scrollRestorationId = "main-content"

  useElementScrollRestoration({
    id: scrollRestorationId,
    getElement: () => scrollableDivRef.current,
  })

  return (
    <div className="flex h-full flex-col">
      <main
        ref={scrollableDivRef}
        data-scroll-restoration-id={scrollRestorationId}
        className="flex-1 overflow-y-auto px-4"
      >
        <Outlet />
      </main>
      <BottomNavigation />
    </div>
  )
}
