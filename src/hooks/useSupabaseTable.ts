import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

interface UseSupabaseTableOptions<Row, Item> {
  table: string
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
      let query = client.from(table).select("*").order(orderBy, { ascending: true })
      if (filterColumn) {
        query = query.eq(filterColumn, true)
      }

      const { data, error } = await query
      if (!cancelled && !error && Array.isArray(data)) {
        setItems((data as Row[]).map(mapRow))
        setIsLive(true)
      }
      if (!cancelled) {
        setLoading(false)
      }
    }

    fetchRows()

    const channel = client
      .channel(`realtime-${table}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        () => {
          fetchRows()
        }
      )
      .subscribe()

    return () => {
      cancelled = true
      client.removeChannel(channel)
    }
  }, [table, orderBy, filterColumn])

  return { items, loading, isLive }
}
