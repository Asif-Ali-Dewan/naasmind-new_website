import { useSupabaseTable } from "@/hooks/useSupabaseTable"

export interface ContactSettings {
  email: string
  phoneDisplay: string
  whatsappNumber: string
  officeTitle: string
  officeAddress: string
  secondaryOfficeTitle: string | null
  secondaryOfficeAddress: string | null
}

interface ContactSettingsRow {
  email: string
  phone_display: string
  whatsapp_number: string
  office_title: string
  office_address: string
  secondary_office_title: string | null
  secondary_office_address: string | null
}

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  email: "info@naasmind.com",
  phoneDisplay: "+880 1822 908830",
  whatsappNumber: "8801822908830",
  officeTitle: "Dhaka Studio",
  officeAddress: "2nd Floor, Jabbar Tower, Mirpur 13, Dhaka, Bangladesh",
  secondaryOfficeTitle: "Global Remote Hub",
  secondaryOfficeAddress:
    "Collaborating asynchronously across Asia, Europe, and North America",
}

function normalizeWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "")
  return digits || DEFAULT_CONTACT_SETTINGS.whatsappNumber
}

function mapContactSettingsRow(row: ContactSettingsRow): ContactSettings {
  return {
    email: row.email?.trim() || DEFAULT_CONTACT_SETTINGS.email,
    phoneDisplay: row.phone_display?.trim() || DEFAULT_CONTACT_SETTINGS.phoneDisplay,
    whatsappNumber: normalizeWhatsappDigits(row.whatsapp_number || row.phone_display || ""),
    officeTitle: row.office_title?.trim() || DEFAULT_CONTACT_SETTINGS.officeTitle,
    officeAddress: row.office_address?.trim() || DEFAULT_CONTACT_SETTINGS.officeAddress,
    secondaryOfficeTitle: row.secondary_office_title?.trim() || null,
    secondaryOfficeAddress: row.secondary_office_address?.trim() || null,
  }
}

export function useContactSettings(): ContactSettings {
  const { items } = useSupabaseTable<ContactSettingsRow, ContactSettings>({
    table: "contact_settings",
    orderBy: "updated_at",
    filterColumn: "is_active",
    fallbackData: [DEFAULT_CONTACT_SETTINGS],
    mapRow: mapContactSettingsRow,
  })

  return items[0] ?? DEFAULT_CONTACT_SETTINGS
}
