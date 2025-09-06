import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

export const useTeacherGetUrlHook = () => {
  const [ urlName, setUrlName ] = useState("main")

  const location = useLocation()

  useEffect(() => {

    const urlLists = location.pathname.split("/")
    
    setUrlName(urlLists[urlLists.length - 1])

  }, [ location ])

  return { urlName }
}