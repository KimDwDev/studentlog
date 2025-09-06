import { useEffect, useState } from "react"
import { ProfileTeacherGetUserDataFetch } from "../functions"

export const useProfileTeacherGetUserDataHook = (computerNumber, setComputerNumber) => {
  const [ userName, setUserName ] = useState("")
  const [ userEmail, setUserEmail ] = useState("")
  const [ userBirthDay, setUserBirthDay ] = useState("")
  const [ phoneLists, setPhoneLists ] = useState(["","",""])

  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/profile/get`
    const getUserProfileData = async ( url, computerNumber, setComputerNumber ) => {
      const response = await ProfileTeacherGetUserDataFetch(url, computerNumber, setComputerNumber)
      if (response) {
        setUserName(response["user_name"])
        setUserEmail(response["user_email"])
        setUserBirthDay(response["user_birthday"])
        if (response["user_phone"] && String(response["user_phone"]).length === 11) {
          const phoneNumber = String(response["user_phone"])
          setPhoneLists( Array.from([ phoneNumber.slice(0,3), phoneNumber.slice(3, 7), phoneNumber.slice(7,11) ]))
        }
      }
    }

    if (computerNumber) {
      getUserProfileData(url, computerNumber, setComputerNumber)
    }

  }, [ computerNumber, setComputerNumber ])

  return { userName, userEmail, userBirthDay, phoneLists, setPhoneLists }
}