import { useNavigate } from "react-router-dom"
import { useCallback } from "react"

export const useNavbarRightGoUrlBtnHook = () => {
  const navigate = useNavigate()

  const clickNavbarRightBtn = useCallback((event) => {
    if (event.target.id === "navbarRightLoginBtn") {
      navigate("/login/")
    }

  }, [ navigate ])

  return { clickNavbarRightBtn }
}