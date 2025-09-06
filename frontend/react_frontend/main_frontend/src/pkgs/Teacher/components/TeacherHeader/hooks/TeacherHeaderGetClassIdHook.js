import { useLocation } from "react-router-dom"
import { useState, useEffect } from "react"

export const useTeacherHeaderGetClassIdHook = () => {
  const [ classId, setClassId ] = useState("")

  const location = useLocation()
  useEffect(() => {
    const urlName = location.pathname
    const urlLists = urlName.split("/")
    const class_id = urlLists[urlLists.length- 3]
    setClassId(class_id)
  }, [ location ])


  return { classId }
}