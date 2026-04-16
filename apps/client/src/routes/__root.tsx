// routes/__root.tsx
import { createRootRoute, Link, Outlet } from "@tanstack/react-router"
import { useTelegramBackButton } from "../hooks/useBackButton"
import { Header } from "@/components/header"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@workspace/ui/components/empty"
import { Button } from "@workspace/ui/components/button"
import { Toaster } from "@workspace/ui/components/sonner"
import { CircleAlert, CircleCheck, CircleX, LoaderCircle } from "lucide-react"
import { viewport } from "@tma.js/sdk-react"

function RootLayout() {
  useTelegramBackButton()
  const insets = viewport.safeAreaInsets()
  const contentInsets = viewport.contentSafeAreaInsets()

  return (
    <div
      style={{
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
      className="flex h-svh w-svw flex-col overflow-hidden"
    >
      <div
        style={{ height: insets.top }}
        className="bg-black/20 dark:bg-background"
      ></div>
      <Header
        style={{ height: contentInsets.top }}
        className="overflow-hidden"
      />
      <div className="flex-1 overflow-hidden">
        <Outlet />
      </div>
      <Toaster
        position="top-center"
        swipeDirections={["right", "top", "left"]}
        mobileOffset={{
          top: insets.top + contentInsets.top + 10,
        }}
        icons={{
          success: <CircleCheck className="size-5 text-green-500" />,
          warning: <CircleAlert className="size-5 text-yellow-500" />,
          error: <CircleX className="size-5 text-red-500" />,
          loading: (
            <LoaderCircle className="size-5 animate-spin text-primary" />
          ),
        }}
        toastOptions={{
          classNames: {
            default: "flex items-center",
            content: "flex-1",
          },
        }}
      />
      <div
        style={{ height: insets.bottom }}
        className="bg-black/20 dark:bg-background"
      ></div>
    </div>
  )
}

function NotFound() {
  return (
    <Empty className="h-full">
      <EmptyHeader>
        <EmptyTitle>404 - Не найдено</EmptyTitle>
        <EmptyDescription>
          Страница, которую вы ищете, не существует.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link to="/feed">Перейти на главную</Link>
        </Button>
        <EmptyDescription>
          Нужна помощь? <a href="#">Сообщите нам об ошибке</a>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})
