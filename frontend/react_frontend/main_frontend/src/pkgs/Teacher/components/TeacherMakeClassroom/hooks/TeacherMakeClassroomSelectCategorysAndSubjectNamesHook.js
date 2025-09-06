import { TeacherMakeClassroomGetCategorysFetch } from "../functions"
import { useCallback, useEffect, useState } from "react"

export const useTeacherMakeClassroomSelectCategoryAndSubjectNameHook = () => {
  const [ categoryDatas, setCategoryDatas ] = useState([])
  const [ subjectName, setSubjectNames ] = useState([])

  useEffect(() => {
    const node_backend_url = process.env.REACT_APP_NODE_BACKEND_URL 
    const url = `${node_backend_url}/content/get/categorys`

    const getCategoryDataFunc = async (url) => {
      const response = await TeacherMakeClassroomGetCategorysFetch(url)
      if (response) {
        setCategoryDatas(response)
      }
    }

    getCategoryDataFunc(url)

  },[ ])

  const clickCategoryBtn = useCallback((event) => {
    if (event.target.className === "subjectGetnCategorySelect") {
      const value = event.target.value
      const choiceSubjectDatas = categoryDatas.filter((categoryData) => {
        if (categoryData["category_id"] === value) {
          return true
        } else {
          return false
        }
      })
      const subject_name_datas = choiceSubjectDatas[0]["subjects"].map((d) => {return d["subject_name"]})
      setSubjectNames(subject_name_datas)

    }

  }, [ categoryDatas ])

  return { categoryDatas, subjectName, clickCategoryBtn }
}