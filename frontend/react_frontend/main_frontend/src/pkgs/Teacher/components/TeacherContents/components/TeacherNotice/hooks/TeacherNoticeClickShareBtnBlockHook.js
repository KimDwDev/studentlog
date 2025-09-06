import { useCallback } from "react"

export const useTeacherNoticeClickShareBtnBlockHook = () => {
  const clickNoticeShareBtn = useCallback((event) => {
    if (event.target.className === "more-vert-icon1") {
      const eventTargetDiv = event.target.closest("#noticeDiv")
      const optionBox = eventTargetDiv.querySelector(".fileshare-options")
      if (optionBox.style.display === "none") {
        optionBox.style.display = "block"
      } else {
        optionBox.style.display = "none"
      }
    }

  }, [ ])

  return { clickNoticeShareBtn }
}