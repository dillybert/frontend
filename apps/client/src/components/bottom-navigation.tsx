import { Link } from "@tanstack/react-router"
import { cn } from "@workspace/ui/lib/utils"
import type React from "react"
import { ClipboardClock, ShoppingBasket, Utensils } from "lucide-react"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { Trans } from "@lingui/react/macro"
import { useLaunchParams } from "@tma.js/sdk-react"

export function BottomNavigation({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const launchParams = useLaunchParams()

  return (
    <div
      className={cn(
        "flex h-16 border-t border-sidebar-border bg-sidebar select-none",
        className
      )}
      {...props}
    >
      <Link
        to="/feed"
        replace={true}
        activeProps={{ className: "text-sidebar-primary" }}
        className="flex flex-1 flex-col items-center justify-center gap-1 text-sidebar-foreground transition-colors"
      >
        <Utensils />
        <span className="text-xs font-medium">
          <Trans>Restaurants</Trans>
        </span>
      </Link>

      <Link
        to="/orders"
        replace={true}
        activeProps={{ className: "text-sidebar-primary" }}
        className="flex flex-1 flex-col items-center justify-center gap-1 text-sidebar-foreground transition-colors"
      >
        <ClipboardClock />
        <span className="text-xs font-medium">
          <Trans>My Orders</Trans>
        </span>
      </Link>

      <Link
        to="/cart"
        replace={true}
        activeProps={{ className: "text-sidebar-primary" }}
        className="flex flex-1 flex-col items-center justify-center gap-1 text-sidebar-foreground transition-colors"
      >
        <div className="relative">
          <ShoppingBasket />
          <span className="absolute right-0 bottom-0 z-10 size-2 rounded-full bg-sidebar-primary bg-blend-color ring-2 ring-background select-none" />
        </div>
        <span className="text-xs font-medium">
          <Trans>Cart</Trans>
        </span>
      </Link>

      <Link
        to="/profile"
        replace={true}
        activeProps={{ className: "group active" }}
        className="flex flex-1 flex-col items-center justify-center gap-1"
      >
        <Avatar size="lg">
          <AvatarImage
            className="border-2 border-sidebar-border transition-colors group-[.active]:border-sidebar-primary"
            src={launchParams.tgWebAppData?.user?.photo_url}
            alt="Avatar"
          />
          <AvatarFallback>AV</AvatarFallback>
          <AvatarBadge className="bg-sidebar-primary" />
        </Avatar>
      </Link>
    </div>
  )
}
