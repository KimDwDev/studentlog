import { useCallback, useState } from "react"

export const useTeacherStartStudyCheckChapterNameHook = (chapterAndTopicList) => {
  const [ topicList, setTopicList ] = useState([])
  const clickChapterList = useCallback((event) => {
    if (event.target.className === "chapterList") {
      const value = parseInt(event.target.value)
      for (let chapter of chapterAndTopicList) {
        if (chapter["chapter_number"] === value) {
          setTopicList(chapter["topics"])
          break
        }
      }
    }
  }, [ chapterAndTopicList ])

  return { topicList, clickChapterList }
}