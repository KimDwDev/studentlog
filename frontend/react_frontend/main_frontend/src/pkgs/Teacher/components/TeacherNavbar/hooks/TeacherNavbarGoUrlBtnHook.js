import { useCallback } from "react"

export const useTeacherNavbarGoUrlBtnHook = () => {
  const clickMainMenu = useCallback((event) => {
    if (event.target.id === "mainNavbarHome") {
      window.location.href = "/"
    }
  }, [])

  return { clickMainMenu }
}