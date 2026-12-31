import type { ReactNode } from "react"

export function HomepageWrap({
  children,
  type,
  className,
  id,
}: {
  children: ReactNode
  type: "full" | "strict"
  className?: React.ReactNode
  id?: string
}) {
  if (type == "strict") {
    return (
      <div
        id={id}
        className={`flex justify-center items-center mx-auto w-full max-w-325 py-5 px-2.5 ${className}`}
      >
        {children}
      </div>
    )
  } else if (type == "full") {
    return (
      <div
        id={id}
        className={`mx-auto w-full py-5 px-2.5 justify-center items-center h-fit relative ${className}`}
      >
        {children}
      </div>
    )
  }
}
