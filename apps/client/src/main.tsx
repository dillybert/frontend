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
} from "@tma.js/sdk-react"

import { createRouter, RouterProvider } from "@tanstack/react-router"
import { routeTree } from "./routeTree.gen"
import { InsetsProvider } from "./providers/insets-provider"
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

function setupTelegram() {
  init()

  miniApp.mount()
  backButton.mount()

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

  const insets = viewport.safeAreaInsets()
  const contentInsets = viewport.contentSafeAreaInsets()

  const savedRaw = localStorage.getItem("locale")

  const saved: Locale =
    savedRaw === "ru" || savedRaw === "kk" ? savedRaw : DEFAULT_LOCALE
  await loadLocale(saved)

  createRoot(rootElement).render(
    <StrictMode>
      <ThemeProvider defaultTheme="system" storageKey="client-theme">
        <InsetsProvider insets={insets} contentInsets={contentInsets}>
          <I18nProvider i18n={i18n}>
            <RouterProvider router={router} />
          </I18nProvider>
        </InsetsProvider>
      </ThemeProvider>
      <Analytics />
    </StrictMode>
  )
}

bootstrap()
