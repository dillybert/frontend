import { createContext, useContext, type ReactNode } from "react"

export type Insets = {
  top: number
  right: number
  bottom: number
  left: number
}

export type ContentInsets = Insets

type InsetsContextValue = {
  insets: Insets
  contentInsets: ContentInsets
}

const InsetsContext = createContext<InsetsContextValue | null>(null)

type InsetsProviderProps = {
  insets: Insets
  contentInsets: ContentInsets
  children: ReactNode
}

export const InsetsProvider = ({
  insets,
  contentInsets,
  children,
}: InsetsProviderProps) => {
  return (
    <InsetsContext.Provider value={{ insets, contentInsets }}>
      {children}
    </InsetsContext.Provider>
  )
}

export const useInsets = () => {
  const ctx = useContext(InsetsContext)
  if (!ctx) throw new Error("InsetsProvider missing")
  return ctx.insets
}

export const useContentInsets = () => {
  const ctx = useContext(InsetsContext)
  if (!ctx) throw new Error("InsetsProvider missing")
  return ctx.contentInsets
}
