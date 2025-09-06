import { useNavigate } from "react-router-dom"
import { useCallback } from "react"

export const useMainIntroduceGoUrlBtnHook = () => {
  const navigate = useNavigate()

  const clickMainIntroduceGoUrlBtn = useCallback((event) => {
    if (event.target.id === "mainIntroduceGoUrlBtnB" || event.target.id === "mainIntroduceGoUrlBtnImg") {
      navigate("/nocontent/")
    }

  }, [navigate])

  return { clickMainIntroduceGoUrlBtn }
}