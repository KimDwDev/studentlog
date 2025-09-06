import { useEffect } from "react"

export const useTeacherClassroomCountTeacherClassHook = ( contentsList, setClassroomNumber ) => {
  useEffect(() => {
    if (contentsList && contentsList.length > 0) {
      setClassroomNumber(contentsList.length)
    } else {
      setClassroomNumber(0)
    }
  }, [ contentsList, setClassroomNumber ])
}