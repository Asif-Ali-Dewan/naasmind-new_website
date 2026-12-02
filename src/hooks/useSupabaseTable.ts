import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

interface UseSupabaseTableOptions<Row, Item> {
  table: string
  select?: string
  orderBy?: string
  filterColumn?: string
  fallbackData: Item[]
  mapRow: (row: Row) => Item
}

/**
 * Fetches rows from a Supabase table and subscribes to realtime postgres_changes
 * so updates in Supabase automatically reflect on the website.
 * Falls back cleanly to local static data when Supabase env vars are not set.
 */
export function useSupabaseTable<Row, Item>({
  table,
  select = "*",
  orderBy = "sort_order",
  filterColumn,
  fallbackData,
  mapRow,
}: UseSupabaseTableOptions<Row, Item>) {
  const [items, setItems] = useState<Item[]>(fallbackData)
  const [loading, setLoading] = useState<boolean>(Boolean(supabase))
  const [isLive, setIsLive] = useState<boolean>(false)

  useEffect(() => {
    const client = supabase
    if (!client) {
      setLoading(false)
      setIsLive(false)
      return
    }

    let cancelled = false

    async function fetchRows() {
      if (!client) return
      let query = client.from(table).select(select).order(orderBy, { ascending: true })
      if (filterColumn) {
        query = query.eq(filterColumn, true)
      }

      const { data, error } = await query
      if (error && !cancelled) {
        console.warn(`[Supabase] Failed loading "${table}": ${error.message}`)
      }
      if (!cancelled && !error && Array.isArray(data)) {
        setItems((data as Row[]).map(mapRow))
        setIsLive(true)
      }
      if (!cancelled) {
        setLoading(false)
      }
    }

    fetchRows()

    const channelId = `realtime-${table}-${Math.random().toString(36).slice(2, 10)}`
    const channel = client
      .channel(channelId)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        () => {
          fetchRows()
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED" && !cancelled) {
          fetchRows()
        }
      })

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        fetchRows()
      }
    }

    window.addEventListener("focus", handleVisibilityOrFocus)
    window.addEventListener("online", fetchRows)
    document.addEventListener("visibilitychange", handleVisibilityOrFocus)

    const pollTimer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchRows()
      }
    }, 15_000)

    return () => {
      cancelled = true
      window.removeEventListener("focus", handleVisibilityOrFocus)
      window.removeEventListener("online", fetchRows)
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus)
      window.clearInterval(pollTimer)
      client.removeChannel(channel)
    }
  }, [table, select, orderBy, filterColumn])

  return { items, loading, isLive }
}
