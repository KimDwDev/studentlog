import { useCallback } from "react"

export const useProfileTeacherCloseCouponModalHook = (modalRef) => {
  const clickCloseModalBtn = useCallback((event) => {
    if (event.target.className === "a closeModalBtn") {
      modalRef.current.close()
    }
  }, [ modalRef ])

  return { clickCloseModalBtn }
}