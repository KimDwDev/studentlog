import { useNavigate } from "react-router-dom"
import { useCallback } from "react"

export const useNavbarGoUrlBtnHook = () => {
  const navigate = useNavigate()

  const clickNavbarGoBtn = useCallback((event) => {
    if (event.target.id === "mainNavbarLogoBtn" || event.target.id === "mainNavBarHomebtn" ) {
      navigate("/")
    } else if (event.target.id === "mainNavbarContentBtn") {
      navigate("/nocontent/")
    }
  },[ navigate ])

  return { clickNavbarGoBtn }
}