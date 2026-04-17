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
  useRawInitData,
} from "@tma.js/sdk-react"

import { createRouter, RouterProvider } from "@tanstack/react-router"
import { routeTree } from "./routeTree.gen"
import { I18nProvider } from "@lingui/react"
import { i18n } from "@lingui/core"
import { loadLocale, type Locale, DEFAULT_LOCALE } from "./i18n"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "./lib/queryClient"
import { AuthProvider } from "./providers/auth-provider"

const router = createRouter<typeof routeTree>({
  routeTree,
  defaultViewTransition: true,
  scrollRestoration: true,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

function setupTelegram() {
  init()

  miniApp.mount()
  backButton.mount()

  locationManager.mount()

  closingBehavior.mount()
  closingBehavior.enableConfirmation()

  swipeBehavior.mount()
  swipeBehavior.disableVertical()
}

async function setupViewport() {
  viewport.requestFullscreen.ifAvailable()

  await viewport.mount()
}

async function bootstrap() {
  setupTelegram()
  await setupViewport()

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
          <QueryClientProvider client={queryClient}>
            <AuthProvider>
              <RouterProvider router={router} />
            </AuthProvider>
          </QueryClientProvider>
        </I18nProvider>
      </ThemeProvider>
      <Analytics />
    </StrictMode>
  )
}

bootstrap()
