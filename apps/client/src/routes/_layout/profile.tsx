import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router"
import { Skeleton } from "@workspace/ui/components/skeleton"
import { Label } from "@workspace/ui/components/label"
import { useTheme } from "@workspace/ui/providers/theme-provider"
import { Trans } from "@lingui/react/macro"
import { ChevronRight, Plus } from "lucide-react"
import {
  addToHomeScreen,
  checkHomeScreenStatus,
  locationManager,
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
import { Button } from "@workspace/ui/components/button"
import { useEffect, useState } from "react"
import { toast } from "@workspace/ui/components/sonner"
import { t } from "@lingui/core/macro"
import { Switch } from "@workspace/ui/components/switch"

export const Route = createFileRoute("/_layout/profile")({
  component: RouteComponent,
  pendingComponent: PendingComponent,
  loader: async () => {
    return await new Promise((resolve) => setTimeout(resolve, 5000))
  },
})

function RouteComponent() {
  const navigate = useNavigate()
  const { theme } = useTheme()
  const { i18n } = useLingui()
  const launchParams = useLaunchParams()

  const [isAddedDialogOpen, setIsAddedDialogOpen] = useState(false)
  const [isUnsupportedDialogOpen, setIsUnsupportedDialogOpen] = useState(false)
  const [isLocationRequestedDialogOpen, setIsLocationRequestedDialogOpen] =
    useState(false)

  const [locationEnabled, setLocationEnabled] = useState(false)
  const [locationAccessGranted, setLocationAccessGranted] = useState(false)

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
    const allowed = localStorage.getItem("location-allowed") === "true"
    const granted = locationManager.isAccessGranted()

    setLocationEnabled(allowed)
    setLocationAccessGranted(granted)
  }, [])

  useEffect(() => {
    on("home_screen_failed", handleAddToHomeScreenFailed)

    return () => {
      off("home_screen_failed", handleAddToHomeScreenFailed)
    }
  }, [])

  console.log(launchParams)

  return (
    <>
      <h1 className="mt-4 mb-2 ml-2 text-xl font-semibold">
        <Trans>Profile</Trans>
      </h1>
      <ul className="rounded-md border bg-card px-3">
        <li className="border-b last:border-b-0">
          <button className="flex h-14 w-full items-center gap-2">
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
      </ul>

      <h1 className="mt-4 mb-2 ml-2 text-xl font-semibold">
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
          <div className="flex h-14 w-full items-center gap-2">
            <Label className="text-md inline-block min-w-0 flex-1 truncate text-left">
              <Trans>Location request</Trans>
            </Label>

            <Switch
              checked={locationEnabled && locationAccessGranted}
              onCheckedChange={async (checked) => {
                if (checked) {
                  const success = await locationManager.requestLocation()

                  if (success) {
                    setLocationAccessGranted(true)
                    setLocationEnabled(true)
                    localStorage.setItem("location-allowed", "true")
                  } else {
                    toast.warning(t`Location disabled`, {
                      description: t`Allow access in settings`,
                      action: (
                        <Button
                          size="sm"
                          onClick={locationManager.openSettings}
                        >
                          <Trans>Settings</Trans>
                        </Button>
                      ),
                    })
                    setLocationEnabled(false)
                    localStorage.setItem("location-allowed", "false")
                  }
                } else {
                  setIsLocationRequestedDialogOpen(true)
                }
              }}
            />
          </div>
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

      <Outlet />

      <Dialog
        open={isLocationRequestedDialogOpen}
        onOpenChange={setIsLocationRequestedDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              <Trans>Disable Location?</Trans>
            </DialogTitle>
            <DialogDescription>
              <Trans>Some features may not work without location access.</Trans>
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">
                <Trans>Close</Trans>
              </Button>
            </DialogClose>

            <Button
              onClick={() => {
                localStorage.setItem("location-allowed", "false")
                setLocationEnabled(false)
                setIsLocationRequestedDialogOpen(false)
              }}
            >
              <Trans>Disable location allow</Trans>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
      <Skeleton className="mt-4 mb-2 ml-2 h-6 w-1/3" />

      <ul className="rounded-md border bg-card px-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <li
            key={i}
            className="flex h-14 items-center justify-between border-b last:border-b-0"
          >
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-6 w-16" />
          </li>
        ))}
      </ul>
    </>
  )
}
