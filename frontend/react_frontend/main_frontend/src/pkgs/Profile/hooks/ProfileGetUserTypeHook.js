import { useLocation } from "react-router-dom"
import { useEffect, useState } from "react"

export const useProfileGetUserTypeHook = () => {
  const [ userType, setUserType ] = useState("")
  const location = useLocation()

  useEffect(() => {
    const urlName = location.pathname
    const urlList = urlName.split("/")
    const types = urlList[urlList.length - 1]
    setUserType(types)

  }, [ location ])

  return { userType }
}