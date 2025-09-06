import { useEffect, useState } from "react"
import { TeacherShareFileGetChapterAndTopicListFetch } from "../functions"

export const useTeacherShareFileGetChapterAndTopicListHook = ( classId, computerNumber, setComputerNumber ) => {
  const [ chapterList, setChapterList ] = useState([])
  const [ topicList, setTopicList ] = useState([])

  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/etc/get/chapterandtopics`
    const getChapterAndTopicData = async (url, datas, computerNumber, setComputerNumber) => {
      const response = await TeacherShareFileGetChapterAndTopicListFetch(url, datas, computerNumber, setComputerNumber)
      if (response) {
        setChapterList(response)
      }
    }

    if (computerNumber && classId) {
      const data = {
        class_id : classId
      }

      getChapterAndTopicData(url, data, computerNumber, setComputerNumber)
    }

  }, [ classId, computerNumber, setComputerNumber ])

  return { chapterList, topicList, setTopicList }
}