import { useEffect, useState } from "react"
import { TeacherStartStudyGetChapterAndTopicListFetch } from "../functions"

export const useTeacherStartStudyGetChapterAndTopicListHook = (classId, computerNumber, setComputerNumber) => {
  const [ chapterAndTopicList, setChapterAndTopicList ] = useState([])
  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/etc/get/chapterandtopics`
    const getChapterAndTopicListFunc = async ( url, datas, computerNumber, setComputerNumber ) => {
      const response = await TeacherStartStudyGetChapterAndTopicListFetch(url, datas, computerNumber, setComputerNumber)
      if (response) {
        setChapterAndTopicList(response)
      }
    }

    if (computerNumber && classId) {
      const data = {
        "class_id" : classId
      }
      getChapterAndTopicListFunc(url, data, computerNumber, setComputerNumber)
    }

  },[ classId, computerNumber, setComputerNumber ])

  return { chapterAndTopicList }
}