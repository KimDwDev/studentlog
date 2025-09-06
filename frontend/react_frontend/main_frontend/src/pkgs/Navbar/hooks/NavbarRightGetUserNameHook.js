import { useEffect, useState } from "react"
import { NavbarGetUserNameFetch } from "../functions"

export const useNavbarRightGetUserNameHook = (computerNumber, setComputerNumber) => {
  const [ userName, setUserName ] = useState("")
  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/getusername`
    const getUserNameFunc = async ( url, computerNumber, setComputerNumber ) => {
      const response = await NavbarGetUserNameFetch(url, computerNumber, setComputerNumber)
      if (response) {
        setUserName(response["user_name"])
      }
    }

    if (computerNumber) {
      getUserNameFunc(url, computerNumber, setComputerNumber)
    }

  }, [ computerNumber, setComputerNumber ])

  return { userName }
}