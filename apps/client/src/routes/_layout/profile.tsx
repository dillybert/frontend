import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router"
import { Skeleton } from "@workspace/ui/components/skeleton"
import { Label } from "@workspace/ui/components/label"
import { useTheme } from "@workspace/ui/providers/theme-provider"
import { Trans } from "@lingui/react/macro"
import { ChevronRight, CircleAlert, Plus } from "lucide-react"
import {
  addToHomeScreen,
  checkHomeScreenStatus,
  off,
  on,
  useLaunchParams,
} from "@tma.js/sdk-react"
import { useLingui } from "@lingui/react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@workspace/ui/components/popover"
import { Button } from "@workspace/ui/components/button"
import { useEffect, useState } from "react"
import { toast } from "@workspace/ui/components/sonner"
import { t } from "@lingui/core/macro"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { queryClient } from "@/lib/queryClient"
import { getProfile } from "@workspace/api/endpoints/profile"

export const Route = createFileRoute("/_layout/profile")({
  component: RouteComponent,
  pendingComponent: PendingComponent,
  loader: async () => {
    return queryClient.ensureQueryData({
      queryKey: ["me"],
      queryFn: getProfile,
      staleTime: 1000 * 60 * 1,
    })
  },
})

function RouteComponent() {
  const data = Route.useLoaderData()

  const navigate = useNavigate()
  const { theme } = useTheme()
  const { i18n } = useLingui()
  const launchParams = useLaunchParams()

  const [isAddedDialogOpen, setIsAddedDialogOpen] = useState(false)
  const [isUnsupportedDialogOpen, setIsUnsupportedDialogOpen] = useState(false)

  const handleAddToHomeScreen = async () => {
    const status = await checkHomeScreenStatus()

    switch (status) {
      case "added":
        setIsAddedDialogOpen(true)
        break

      case "missed":
      case "unknown": // status is unreliable on iOS, but we can still add to home screen
        addToHomeScreen()
        break

      case "unsupported":
        setIsUnsupportedDialogOpen(true)
        break

      default:
        console.warn("Unknown status: ", status)
    }
  }

  const handleAddToHomeScreenFailed = () => {
    toast.error(t`Failed to add to home screen`)
  }

  useEffect(() => {
    on("home_screen_failed", handleAddToHomeScreenFailed)

    return () => {
      off("home_screen_failed", handleAddToHomeScreenFailed)
    }
  }, [])

  return (
    <>
      <div className="my-6 flex flex-col items-center gap-1">
        <Avatar className="h-25 max-h-25 min-h-25 w-25 max-w-25 min-w-25 border-3">
          <AvatarImage
            src={launchParams.tgWebAppData?.user?.photo_url}
            alt="User avatar"
            loading="lazy"
          />
          <AvatarFallback className="text-4xl uppercase">
            {launchParams.tgWebAppData?.user?.first_name?.slice(0, 2)}
          </AvatarFallback>
        </Avatar>

        {launchParams.tgWebAppData?.user?.username && (
          <span className="text-sm font-semibold text-muted-foreground">
            @{launchParams.tgWebAppData?.user?.username}
          </span>
        )}

        <div className="flex items-center justify-center gap-1">
          <span className="max-w-[70vw] min-w-0 truncate text-xl font-bold">
            {launchParams.tgWebAppData?.user?.first_name}
          </span>

          <Popover>
            <PopoverTrigger asChild>
              <Button size="icon-sm" variant="ghost">
                <CircleAlert />
              </Button>
            </PopoverTrigger>

            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>
                  <Trans>Warning</Trans>
                </PopoverTitle>
                <PopoverDescription>
                  <Trans>
                    Your name and profile photo will be visible to others when
                    you leave a review. Your contact details and location will
                    only be shared with the restaurant to fulfill your order.
                  </Trans>
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <h1 className="mt-5 mb-2 px-3 text-xl font-semibold">
        <Trans>Settings</Trans>
      </h1>
      <ul className="rounded-md border bg-card px-3">
        <li className="border-b last:border-b-0">
          <button
            className="flex h-14 w-full items-center gap-2"
            onClick={() => navigate({ to: "/profile/themeDrawer" })}
          >
            <Label className="text-md inline-block min-w-0 flex-1 truncate text-left">
              <Trans>Theme Switcher</Trans>
            </Label>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-light text-foreground/45">
                {theme === "dark" ? (
                  <Trans>Dark theme</Trans>
                ) : theme === "light" ? (
                  <Trans>Light theme</Trans>
                ) : (
                  <Trans>System theme</Trans>
                )}
              </span>

              <ChevronRight />
            </div>
          </button>
        </li>

        <li className="border-b last:border-b-0">
          <button
            className="flex h-14 w-full items-center gap-2"
            onClick={() => navigate({ to: "/profile/localeDrawer" })}
          >
            <Label className="text-md inline-block min-w-0 flex-1 truncate text-left">
              <Trans>Locale Switcher</Trans>
            </Label>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-light text-foreground/45">
                {i18n.locale === "ru" ? (
                  <Trans>Russian</Trans>
                ) : (
                  <Trans>Kazakh</Trans>
                )}
              </span>

              <ChevronRight />
            </div>
          </button>
        </li>

        <li className="border-b last:border-b-0">
          <button
            className="flex h-14 w-full items-center gap-2"
            onClick={handleAddToHomeScreen}
          >
            <Label className="text-md inline-block min-w-0 flex-1 truncate text-left">
              <Trans>Add to Home Screen</Trans>
            </Label>

            <Plus />
          </button>
        </li>
      </ul>

      <h1 className="mt-5 mb-2 px-3 text-xl font-semibold">
        <Trans>Legal</Trans>
      </h1>

      <ul className="rounded-md border bg-card px-3">
        <li className="border-b last:border-b-0">
          <button className="flex h-14 w-full items-center gap-2">
            <Label className="text-md inline-block min-w-0 flex-1 truncate text-left">
              <Trans>Privacy Policy</Trans>
            </Label>
            <ChevronRight />
          </button>
        </li>

        <li className="border-b last:border-b-0">
          <button className="flex h-14 w-full items-center gap-2">
            <Label className="text-md inline-block min-w-0 flex-1 truncate text-left">
              <Trans>Terms of Service</Trans>
            </Label>
            <ChevronRight />
          </button>
        </li>
      </ul>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        <Trans>App version</Trans>{" "}
        <span className="underline">v{__APP_VERSION__}</span>
      </p>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        {data.name}
      </p>

      <Outlet />

      <Dialog open={isAddedDialogOpen} onOpenChange={setIsAddedDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              <Trans>Already added</Trans>
            </DialogTitle>
            <DialogDescription>
              <Trans>This app is already on your home screen.</Trans>
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">
                <Trans>Close</Trans>
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isUnsupportedDialogOpen}
        onOpenChange={setIsUnsupportedDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              <Trans>Unsupported</Trans>
            </DialogTitle>
            <DialogDescription>
              <Trans>This feature is not supported on your device.</Trans>
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">
                <Trans>Close</Trans>
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

function PendingComponent() {
  return (
    <>
      {/* Profile header */}
      <div className="my-6 flex flex-col items-center gap-2">
        <Skeleton className="h-25 w-25 rounded-full" />

        <Skeleton className="h-4 w-28" />

        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-6 w-6 rounded-full" />
        </div>
      </div>

      {/* Settings title */}
      <Skeleton className="mb-2 ml-2 h-6 w-32" />

      {/* Settings list */}
      <ul className="rounded-md border bg-card px-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <li
            key={i}
            className="flex h-14 items-center justify-between border-b last:border-b-0"
          >
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-5 w-20" />
          </li>
        ))}
      </ul>

      {/* Legal title */}
      <Skeleton className="mt-5 mb-2 ml-2 h-6 w-36" />

      {/* Legal list */}
      <ul className="rounded-md border bg-card px-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <li
            key={i}
            className="flex h-14 items-center justify-between border-b last:border-b-0"
          >
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-5 w-5" />
          </li>
        ))}
      </ul>

      {/* Version */}
      <div className="mt-6 flex justify-center">
        <Skeleton className="h-4 w-32" />
      </div>
    </>
  )
}
