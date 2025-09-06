import { useCallback } from "react"
import { useNavigate } from "react-router-dom"

export const useMainLifeRecordGoUrlBtnHook = () => {
  const navigate = useNavigate()

  const clickMainLifeRecordGoUrlBtn = useCallback((event) => {
    if (event.target.id === "mainLifeRecordGoUrlBtnB" || event.target.id === "mainLifeRecordGoUrlBtnImg") {
      navigate("/nocontent/")
    }

  }, [ navigate ])

  return { clickMainLifeRecordGoUrlBtn }
}