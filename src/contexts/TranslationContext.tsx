
"use client"

import { useMessages } from "next-intl"
import { usePathname } from "next/navigation"
import { createContext } from "react"

export const TranslationContext = createContext<any>({})

export function TranslationContextProvider({ children, locale }) {
  const pathname = usePathname()
  const messages = useMessages()

  const translations = messages[locale]

  const pathname_split = pathname.split("/")
  pathname_split[1] = locale

  const currentPathname = pathname_split.join("/")

  return (
    <TranslationContext.Provider
      value={{
        translations,
        lang: locale,
        currentPathname,
      }}
    >
      {children}
    </TranslationContext.Provider>
  )
}
