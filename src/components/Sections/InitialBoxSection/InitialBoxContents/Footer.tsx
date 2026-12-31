"use client"

import { useEffect, useState } from "react"
import { useTheme } from "../../../../hooks/useTheme"

export function Footer() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <footer
      className={`gap-[5px] flex border-[var(--lines-contrast)] border-t-[3px] w-full p-3 overflow-x-hidden justify-center ${
        mounted
          ? theme === "dark"
            ? "pattern-topography-[#e8eaff]/100"
            : "pattern-topography-[#121212]/100"
          : ""
      }`}
    />
  )
}