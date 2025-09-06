import { TeacherContentsGetClassroomDetailFetch } from "../functions"
import { useEffect, useState } from "react"

export const useTeacherContentsGetTeacherClassRoomDetailHook = (classId, computerNumber,setComputerNumber) => {
  const [ classroomDetail, setClassroomDetail ] = useState({})
  const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
  useEffect(() => {
    const url = `${go_backend_url}/auth/teacher/classroom/detail`
    const getClassroomDetailFunc = async ( url, datas, computerNumber, setComputerNumber ) => {
      try {
        const response = await TeacherContentsGetClassroomDetailFetch(url, computerNumber, setComputerNumber, datas)
        if (response) {
          setClassroomDetail(response)
        }
      } catch (err) {
        throw err
      }
    }

    if (classId && computerNumber) {
      const data = {
        class_id : classId
      }
      getClassroomDetailFunc(url, data, computerNumber, setComputerNumber)
    }

  }, [ go_backend_url, classId, computerNumber, setComputerNumber ])
  return { classroomDetail }
}