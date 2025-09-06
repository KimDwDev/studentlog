import { useCallback} from "react"

export const useTeacherShareFileChangeInputBoxHook = ( chapterList, setTopicList ) => {

  const pickChapterDatas = useCallback((event) => {
    if (event.target.id === "pickChapter") {
      const value = event.target.value
      const parseValue = parseInt(value)
      if (parseValue) {
        setTopicList(chapterList[parseValue-1]["topics"])
      } else {
        setTopicList([])
      }
    }
    
  }, [ chapterList, setTopicList ])

  return { pickChapterDatas }
}