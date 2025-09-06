import { useState, useEffect } from "react"

export const useSignUpTermGetUserTypeHook = () => {
  const [ userType, setUserType ] = useState("")

  useEffect(() => {
    const current_url = window.location.href

    const current_url_list = current_url.split("/")

    setUserType(current_url_list[5])
  }, [])

  return { userType }
}