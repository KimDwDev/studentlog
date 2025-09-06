import { useNavigate } from "react-router-dom"
import { useCallback, useContext } from "react"
import { MainContext } from "../../../App"

export const useNavbarGoProfileHook = () => {
  const navigate = useNavigate()
  const { userType } = useContext(MainContext)

  const clickEmailBtn = useCallback((event) => {
    if (event.target.className === "userEmailBtn") {
      navigate(`/profile/${String(userType).toLowerCase()}`)
    }

  }, [ navigate, userType ])

  return { clickEmailBtn }
}