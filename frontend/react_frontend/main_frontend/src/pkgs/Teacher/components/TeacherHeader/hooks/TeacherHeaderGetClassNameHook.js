import { useEffect, useState } from "react"
import { TeacherHeaderGetClassNameFetch } from "../functions"

export const useTeacherHeaderGetClassNameHook = ( classId, computerNumber, setComputerNumber ) => {
  const [ className, setClassName ] = useState("")
  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/classname`
    const getClassNameFunc = async ( url, data, computerNumber, setComputerNumber ) => {
      const response = await TeacherHeaderGetClassNameFetch(url, data, computerNumber, setComputerNumber)
      if (response) {
        setClassName(response["class_name"])
      }
    }

    if (computerNumber && classId) {
      const data = {
        "class_id" : classId,
      }
      getClassNameFunc(url, data, computerNumber, setComputerNumber)
    }

  }, [ computerNumber, setComputerNumber, classId ])

  return { className }
}