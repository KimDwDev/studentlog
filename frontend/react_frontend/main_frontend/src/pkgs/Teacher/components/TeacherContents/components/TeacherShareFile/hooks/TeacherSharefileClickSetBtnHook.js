import { useCallback } from "react"

export const useTeacherShareFileClickSetBtnHook = () => {
  const clickSetBtn = useCallback((event) => {
    if (event.target.className === "more-vert-icon2") {
      const eventTargetDiv = event.target.closest(".fileshare")
      const optionBox = eventTargetDiv.querySelector(".fileshare-options-2")
      if (optionBox.style.display === "none") {
        optionBox.style.display = "block"
      } else {
        optionBox.style.display = "none"
      }
    }
    
  }, [ ])

  return { clickSetBtn }
}