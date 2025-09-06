import { useCallback } from "react"

export const useTeacherShareFileClickNumberHook = ( setCurrentNumber ) => {
  const clickFileNumber = useCallback((event) => {
    const eventTarget = event.target.className
    const targetName = String(eventTarget).split(" ")
    if (targetName[1] === "fileNumber") {
      const numberData = parseInt(event.target.getAttribute("data-number"))
      setCurrentNumber(numberData)
    }
  },[ setCurrentNumber ])

  return { clickFileNumber }
}