import { useCallback } from "react"
import { useNavigate } from "react-router-dom"

export const useMainHeaderGoUrlBtnHook = () => {
  const navigate = useNavigate()

  const clickMainHeaderGoCourse = useCallback((event) => {
    if (event.target.id === "mainHeaderGoCourseBtbB" || event.target.id === "mainHeaderGoCourseBtnImg") {
      navigate("/nocontent/")
    }

  }, [ navigate ])

  return { clickMainHeaderGoCourse }
}