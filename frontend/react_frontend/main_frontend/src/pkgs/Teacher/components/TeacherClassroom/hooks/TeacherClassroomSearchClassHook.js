import { useCallback, useRef } from "react"
import { TeacherClassroomGetDetailClassFetch } from "../functions"

export const useTeacherClassroomSearchClassHook = (setContentsList, computerNumber, setComputerNumber) => {
  const dataInput = useRef(null)

  const clickSearchBtn = useCallback( async (event) => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL

    if (event.target.id === "teacherClassroomSearchBtn") {
      const url = `${go_backend_url}/auth/teacher/classroom/find`

      dataInput.current = document.querySelector("#teacherClassroomSearchInputValue")

      const data = {
        class_name : dataInput.current.value
      }

      const response = await TeacherClassroomGetDetailClassFetch(url, data, computerNumber, setComputerNumber)

      if (response) {
        setContentsList(response)
      } else {
        setContentsList([])
      }
    }

  }, [ setContentsList, computerNumber, setComputerNumber ])

  return { clickSearchBtn }
}