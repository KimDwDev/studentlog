import { useEffect, useState } from "react"

export const useSignUpFinalGetUserTypeAndTermAgree3Hook = () => {
  const [ userType, setUserType ] = useState("")
  const [ termAgree3, setTermAgree3 ] = useState(false)

  useEffect(() => {
    const current_url = window.location.href

    const current_url_list = current_url.split("/")

    setUserType(current_url_list[5])

    const terms = current_url_list[7].split("=")

    if (terms[1] === "true") {
      setTermAgree3(true)
    } else if (terms[1] === "false") {
      setTermAgree3(false)
    }
  }, [  ])

  return { userType, termAgree3 }
}