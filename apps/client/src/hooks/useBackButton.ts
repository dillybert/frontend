import { useEffect, useCallback } from "react"
import { useRouter, useNavigate, useLocation } from "@tanstack/react-router"
import { backButton, hapticFeedback } from "@tma.js/sdk-react"

const TAB_ROUTES = new Set(["/feed", "/orders", "/cart", "/profile"])

export function useTelegramBackButton() {
  const router = useRouter()
  const navigate = useNavigate()
  const location = useLocation()

  const pathname = location.pathname
  const isTab = TAB_ROUTES.has(pathname)
  const isFeed = pathname === "/feed"

  const handleClick = useCallback(() => {
    hapticFeedback.notificationOccurred("success")

    if (!isTab) {
      router.history.back()
      return
    }

    if (isTab && !isFeed) {
      navigate({
        to: "/feed",
        replace: true,
      })
      return
    }
  }, [isTab, isFeed, router])

  useEffect(() => {
    if (!backButton.isMounted()) return

    if (isTab && isFeed) {
      backButton.hide()
      return
    }

    backButton.show()
    backButton.onClick(handleClick)

    return () => {
      backButton.offClick(handleClick)
    }
  }, [handleClick, isTab, isFeed])
}
