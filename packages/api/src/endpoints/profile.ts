import { request } from "../client/http"
import { User } from "../types/user"

export function getProfile({ signal }: { signal?: AbortSignal }) {
  return request<User>("/profile", { signal })
}
