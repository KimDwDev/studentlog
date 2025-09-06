import { useCallback } from "react"

export const useTeacherNoticeClickNumberHook = (setCurrentNumber) => {
  const clickNumberList = useCallback((event) => {
    if (event.target.className === "b numberPick") {
      const nums = event.target.getAttribute("data-number")
      const number = parseInt(nums)

      setCurrentNumber(number)
    }

  },[ setCurrentNumber ])

  return { clickNumberList }
}