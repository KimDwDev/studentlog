import { useCallback } from "react"
import { NavbarClickLogoutBtnFetch } from "../functions"

export const useNavbarLogoutBtnHook = ( computerNumber, setComputerNumber ) => {
  const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL

  const clickLogoutBtn = useCallback( async (event) => {
    const url = `${go_backend_url}/auth/logout`

    if (event.target.id === "navbarRightLogoutBtn") {
      const response =  await NavbarClickLogoutBtnFetch(url, computerNumber, setComputerNumber)
      if (response) {
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        alert(response["message"])
        window.location.reload()
      }
    }
 
  }, [ go_backend_url, computerNumber, setComputerNumber ])

  return { clickLogoutBtn }
}