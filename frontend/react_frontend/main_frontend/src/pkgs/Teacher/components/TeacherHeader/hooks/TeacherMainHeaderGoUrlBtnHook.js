import { useCallback } from "react"
import { useNavigate } from "react-router-dom"

export const useTeacherMainHeaderGoUrlBtnHook = () => {
  const navigate = useNavigate()

  const clickGoTeacherMainHeaderBtnHook = useCallback((event) => {
    if (event.target.id === "teacherMainHeaderClassListBtn") {
      navigate("/teacher/main")
    } else if (event.target.id === "teacherMainHeaderMakeClassBtn") {
      navigate("/teacher/make")
    }
  }, [ navigate ])


  return { clickGoTeacherMainHeaderBtnHook }
}