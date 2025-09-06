import { useEffect, useState } from "react"
import { NavbarGetEmailFetch } from "../functions"

export const useNavbarGetEmailHook = (computerNumber, setComputerNumber) => {
  const [ userEmail, setUserEmail ] = useState("")
  const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL

  useEffect(() => {
    const url = `${go_backend_url}/auth/getemail`

    const getEmailFunc = async (url, computerNumber, setComputerNumber ) => {
      const response = await NavbarGetEmailFetch(url, computerNumber, setComputerNumber)

      if (response) {
        setUserEmail(response["email"])
      }
    }

    if (computerNumber) {
      getEmailFunc(url, computerNumber, setComputerNumber)
    }

  }, [ computerNumber, setComputerNumber, go_backend_url ])

  return { userEmail }
}