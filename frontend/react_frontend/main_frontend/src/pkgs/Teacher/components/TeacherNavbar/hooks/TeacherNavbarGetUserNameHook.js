import { TeacherNavbarGetUserNameFetch } from "../functions"
import { useEffect, useState } from "react"

export const useTeacherNavbarGetUserNameHook = (computerNumber) => {
  const [ teacherName, setTeacherName ] = useState("")

  const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL

  useEffect(() => {
    const url = `${go_backend_url}/auth/getusername`

    const getUserNameFunc = async (url, computer_number) => {
      const response = await TeacherNavbarGetUserNameFetch(url, computer_number)

      if (response) {
        setTeacherName(response["user_name"])
      }
    }

    if (computerNumber) {
      getUserNameFunc(url, computerNumber)
    }

  }, [go_backend_url, computerNumber])

  return { teacherName, computerNumber }
}