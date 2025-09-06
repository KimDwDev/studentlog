import { MainContext } from "../../../App"
import { useCallback, useContext, useState } from "react"

export const useNavbarClickToggleBtnHook = () => {
  const { computerNumber, setComputerNumber } = useContext(MainContext)
  const [ clickToggle, setClickToggle ] = useState(false)

  const clickToggleBtn = useCallback((event) => {
    if (event.target.id === "navbarUserProfileImg") {
      setClickToggle((prev) => { return !prev})
    } 
  },[ ])

  return { computerNumber, clickToggleBtn, clickToggle, setComputerNumber }
}