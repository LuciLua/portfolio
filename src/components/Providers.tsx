
"use client"

import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { NextIntlClientProvider } from "next-intl"
import { TranslationContextProvider } from "../contexts/TranslationContext"

import { dictionaries } from "../dictionaries/dictionaries"
import { ModalContextProvider } from "../contexts/ModalContext"
import { MenuStateColorProvider } from "../contexts/MenuStateColor"
import { ThemeContextProvider } from "../contexts/ThemeContext"

export function Providers({ children, locale }) {
  const dic = dictionaries()

  return (
    <NextIntlClientProvider locale={locale} messages={dic}>
      <ThemeContextProvider>
        <TranslationContextProvider locale={locale}>
          <MenuStateColorProvider>
            <ModalContextProvider>
              {children}
              <ToastContainer className="z-40" />
            </ModalContextProvider>
          </MenuStateColorProvider>
        </TranslationContextProvider>
      </ThemeContextProvider>
    </NextIntlClientProvider>
  )
}
