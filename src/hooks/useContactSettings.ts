export interface ContactSettings {
  email: string
  phoneDisplay: string
  whatsappNumber: string
  officeTitle: string
  officeAddress: string
  secondaryOfficeTitle: string | null
  secondaryOfficeAddress: string | null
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

export function useContactSettings(): ContactSettings {
  return DEFAULT_CONTACT_SETTINGS
}
