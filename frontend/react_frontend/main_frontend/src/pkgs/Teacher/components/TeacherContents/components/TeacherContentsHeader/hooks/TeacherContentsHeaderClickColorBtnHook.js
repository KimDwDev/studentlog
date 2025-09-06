import { useCallback, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export const useTeacherContentsHeaderClickColorBtnHook = (class_id, urlType) => {
  const [ colorList, setColorList ] = useState([true, false, false, false, false])

  useEffect(() => {
    const urlNameLists = ["curriculum", "notice", "student" ,"file", "study"]
    const newColorLists = []
    for (let idx = 0; idx < 5; idx++) {
      if (urlType === urlNameLists[idx]) {
        newColorLists.push(true)
      } else {
        newColorLists.push(false)
      }
    }
    setColorList(newColorLists)
  }, [ urlType ])


  const navigate = useNavigate()

  const clickMenuBtn = useCallback((event) => {
    const eventTarget = event.target.className
    const targetLists = eventTarget.split(" ") 
    const urlNameLists = ["curriculum", "notice", "student" ,"file", "study"]
    if (targetLists[1] === "teacherContentsMenu") {
      let targetNumber = parseInt(targetLists[2])

      // 컬러 리스트
      const newLists = []
      for (let idx = 0; idx < 5; idx ++) {
        if (idx !== (targetNumber - 1)) {
          newLists.push(false)
        } else {
          newLists.push(true)
        }
      }
      setColorList(newLists)

      // url 변경 
      const url = `${class_id}/${urlNameLists[targetNumber-1]}/contents`
      navigate(url)
    }
  }, [ navigate, class_id ])

  return { clickMenuBtn, colorList }
}