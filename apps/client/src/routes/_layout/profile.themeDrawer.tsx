import { createFileRoute, useRouter } from "@tanstack/react-router"
import { useTheme } from "@workspace/ui/providers/theme-provider"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@workspace/ui/components/drawer"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@workspace/ui/components/field"
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group"
import { Trans } from "@lingui/react/macro"
import { useState } from "react"
import { viewport } from "@tma.js/sdk-react"

export const Route = createFileRoute("/_layout/profile/themeDrawer")({
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const { theme, setTheme } = useTheme()

  const insets = viewport.safeAreaInsets()
  const contentInsets = viewport.contentSafeAreaInsets()
  const [isOpen, setIsOpen] = useState(true)

  return (
    <Drawer
      open={isOpen}
      onOpenChange={setIsOpen}
      onAnimationEnd={(open: boolean) => {
        if (!open) router.history.back()
      }}
    >
      <DrawerContent
        style={{
          paddingBottom: insets.bottom + contentInsets.bottom,
        }}
      >
        <RadioGroup
          value={theme}
          onValueChange={setTheme}
          className="w-full px-4"
        >
          <DrawerHeader>
            <DrawerTitle>
              <Trans>Theme Switcher</Trans>
            </DrawerTitle>
            <DrawerDescription>
              <Trans>Select your preferred theme.</Trans>
            </DrawerDescription>
          </DrawerHeader>

          <FieldLabel htmlFor="dark">
            <Field orientation="horizontal">
              <RadioGroupItem value="dark" id="dark" />
              <FieldContent>
                <FieldTitle>
                  <Trans>Dark theme</Trans>
                </FieldTitle>
                <FieldDescription>
                  <Trans>Minimal color contrast for dark backgrounds.</Trans>
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>

          <FieldLabel htmlFor="light">
            <Field orientation="horizontal">
              <RadioGroupItem value="light" id="light" />
              <FieldContent>
                <FieldTitle>
                  <Trans>Light theme</Trans>
                </FieldTitle>
                <FieldDescription>
                  <Trans>Minimal color contrast for light backgrounds.</Trans>
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>

          <FieldLabel htmlFor="system">
            <Field orientation="horizontal">
              <RadioGroupItem value="system" id="system" />
              <FieldContent>
                <FieldTitle>
                  <Trans>System theme</Trans>
                </FieldTitle>
                <FieldDescription>
                  <Trans>Uses the system's color scheme.</Trans>
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
        </RadioGroup>

        <DrawerFooter />
      </DrawerContent>
    </Drawer>
  )
}
