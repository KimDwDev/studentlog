import { useEffect, useState  } from "react"
import { TeacherClassroomGetContentsListFetch } from "../functions"

export const useTeacherClassroomGetAllClasseoomHook = (computerNumber, setComputerNumber) => {
  const [ contentsList, setContentsList ] = useState([])

  const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL

  useEffect(() => {

    const url = `${go_backend_url}/auth/teacher/classroom/findall`

    const findContentsList =  async (url, computerNumber, setComputerNumber) => {
      const response = await TeacherClassroomGetContentsListFetch(url, computerNumber, setComputerNumber)

      if (response) {
        setContentsList(response)
      }
    }

    if (computerNumber) {
      findContentsList(url, computerNumber, setComputerNumber)
    }

  },[ go_backend_url, computerNumber, setComputerNumber ])

  return { contentsList, setContentsList }
}