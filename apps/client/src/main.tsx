import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Analytics } from "@vercel/analytics/react"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@workspace/ui/providers/theme-provider"

import {
  init,
  miniApp,
  closingBehavior,
  swipeBehavior,
  viewport,
  backButton,
  locationManager,
} from "@tma.js/sdk-react"

import { createRouter, RouterProvider } from "@tanstack/react-router"
import { routeTree } from "./routeTree.gen"
import { I18nProvider } from "@lingui/react"
import { i18n } from "@lingui/core"
import { loadLocale, type Locale, DEFAULT_LOCALE } from "./i18n"

const router = createRouter({
  routeTree,
  defaultViewTransition: true,
  scrollRestoration: true,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

async function setupTelegram() {
  init()

  await viewport.mount()

  miniApp.mount()
  backButton.mount()

  locationManager.mount()

  closingBehavior.mount()
  closingBehavior.enableConfirmation()

  swipeBehavior.mount()
  swipeBehavior.disableVertical()
}

async function bootstrap() {
  await setupTelegram()

  const rootElement = document.getElementById("root")

  if (!rootElement) {
    throw new Error("Root element not found")
  }

  const savedRawLocale = localStorage.getItem("locale")

  const savedLocale: Locale =
    savedRawLocale === "ru" || savedRawLocale === "kk"
      ? savedRawLocale
      : DEFAULT_LOCALE
  await loadLocale(savedLocale)

  createRoot(rootElement).render(
    <StrictMode>
      <ThemeProvider defaultTheme="system" storageKey="client-theme">
        <I18nProvider i18n={i18n}>
          <RouterProvider router={router} />
        </I18nProvider>
      </ThemeProvider>
      <Analytics />
    </StrictMode>
  )
}

bootstrap()
