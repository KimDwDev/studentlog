import { useEffect, useState } from "react"
import { TeacherCurriculumGetCurriculumListFetch } from "../functions"

export const useTeacherCurriculumGetDataHook = (category, subject_name) => {
  const [ curriculumList, setCurriculumList ] = useState([])
  const node_backend_url = process.env.REACT_APP_NODE_BACKEND_URL
  useEffect(() => {

    const url = `${node_backend_url}/content/get/main`

    const getCurriculumListsFunc = async (url, datas) => {
      const response = await TeacherCurriculumGetCurriculumListFetch(url, datas)
      if (response) {
        setCurriculumList(response)
      }
    }

    if (category && subject_name) {
      const data = {
        category,
        subject_name
      }
      getCurriculumListsFunc(url, data)
    }
  }, [ node_backend_url, category, subject_name])

  return { curriculumList }
}