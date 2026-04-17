import { useRawInitData } from "@tma.js/sdk-react"
import { request } from "@workspace/api/client/http"
import { createContext, useEffect, useState } from "react"

type AuthContextType = {
  token: string | null
}

const AuthContext = createContext<AuthContextType>({
  token: null,
})

// providers/auth-provider.tsx
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const initData = useRawInitData()
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    async function authenticate() {
      // 1. Сначала проверяем есть ли токен
      const saved = localStorage.getItem("accessToken")
      if (saved) {
        // TODO: проверить не истёк ли (decode JWT exp)
        setToken(saved)
        return
      }

      // 2. Нет токена — идём авторизоваться
      if (!initData) return
      try {
        const res = await request<{ access_token: string }>("/auth/telegram", {
          method: "POST",
          headers: { "X-Init-Data": initData },
        })
        localStorage.setItem("accessToken", res.access_token)
        setToken(res.access_token)
      } catch (e) {
        console.error(e)
      }
    }

    authenticate()
  }, [initData])

  return (
    <AuthContext.Provider value={{ token }}>{children}</AuthContext.Provider>
  )
}
