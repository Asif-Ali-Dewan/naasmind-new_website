/// <reference types="vite/client" />
import { createClient, type SupabaseClient } from "@supabase/supabase-js"

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim()

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

/**
 * Normalizes a Supabase Storage public URL while preserving browser/CDN caching.
 * Append `?v=2` (or use a new filename) in the DB row whenever overwriting an image.
 */
export function resolveFreshStorageUrl(url?: string | null): string {
  return url?.trim() ?? ""
}
