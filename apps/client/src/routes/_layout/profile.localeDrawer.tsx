import { createFileRoute, useRouter } from "@tanstack/react-router"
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
import { Trans, useLingui } from "@lingui/react/macro"
import { useState } from "react"
import { loadLocale } from "@/i18n"
import { viewport } from "@tma.js/sdk-react"

export const Route = createFileRoute("/_layout/profile/localeDrawer")({
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const { i18n } = useLingui()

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
          onValueChange={loadLocale}
          defaultValue={i18n.locale}
          className="w-full px-4"
        >
          <DrawerHeader>
            <DrawerTitle>
              <Trans>Locale Switcher</Trans>
            </DrawerTitle>
            <DrawerDescription>
              <Trans>Select your preferred language.</Trans>
            </DrawerDescription>
          </DrawerHeader>

          <FieldLabel htmlFor="kazakh">
            <Field orientation="horizontal">
              <RadioGroupItem value="kk" id="kazakh" />
              <FieldContent>
                <FieldTitle>
                  <Trans>Kazakh</Trans>
                </FieldTitle>
                <FieldDescription>
                  <Trans>Kazakh language locale.</Trans>
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>

          <FieldLabel htmlFor="russian">
            <Field orientation="horizontal">
              <RadioGroupItem value="ru" id="russian" />
              <FieldContent>
                <FieldTitle>
                  <Trans>Russian</Trans>
                </FieldTitle>
                <FieldDescription>
                  <Trans>Russian language locale.</Trans>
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
