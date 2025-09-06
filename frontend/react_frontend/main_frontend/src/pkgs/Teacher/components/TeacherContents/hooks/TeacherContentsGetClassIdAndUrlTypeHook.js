import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

export const useTeacherContentsGetClassIdAndUrlTypeHook = () => {
  const location = useLocation()
  const [ classId, setClassId ] = useState("")
  const [ urlType, setUrlType ] = useState("")

  useEffect(() => {
    const current_url = location.pathname
    const urlLists = current_url.split("/")
    setClassId(urlLists[2])
    setUrlType(urlLists[urlLists.length - 2])

  }, [ location ])

  return { classId, urlType }
}