/// <reference types="vite/client" />
import { createClient, type SupabaseClient } from "@supabase/supabase-js"

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim()

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

const SESSION_MEDIA_TAG = Date.now().toString(36)

/**
 * Normalizes a Supabase Storage public URL and attaches a per-load cache tag
 * so replacing an image file with the same name never serves stale browser/CDN cache.
 */
export function resolveFreshStorageUrl(url?: string | null): string {
  const cleaned = url?.trim() ?? ""
  if (!cleaned) return ""
  if (!cleaned.includes("/storage/v1/object/public/")) return cleaned

  const separator = cleaned.includes("?") ? "&" : "?"
  return `${cleaned}${separator}cb=${SESSION_MEDIA_TAG}`
}
