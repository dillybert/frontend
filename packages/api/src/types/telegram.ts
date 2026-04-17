export interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  language_code?: string
  is_premium?: boolean
  photo_url?: string
  is_bot?: boolean
  allows_write_to_pm?: boolean
  added_to_attachment_menu?: boolean
}

export interface TelegramChat {
  id: number
  type: string
  title?: string
  username?: string
  photo_url?: string
}

export interface TelegramInitData {
  query_id?: string
  auth_date: Date
  hash: string
  signature?: string

  user?: TelegramUser
  receiver?: TelegramUser

  chat?: TelegramChat
  chat_type?: string
  chat_instance?: string

  start_param?: string
  can_send_after?: number
}
