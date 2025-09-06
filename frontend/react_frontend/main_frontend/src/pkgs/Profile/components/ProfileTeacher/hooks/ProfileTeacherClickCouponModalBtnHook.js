import { useCallback, useRef } from "react"

export const useProfileTeacherClickCouponModalBtnHook = () => {
  const modalRef = useRef(null)

  const clickDialogBtn = useCallback((event) => {
    if (event.target.className === "a accessBtn") {
      modalRef.current.showModal()
    }
  }, [ ])

  return { modalRef, clickDialogBtn }
}