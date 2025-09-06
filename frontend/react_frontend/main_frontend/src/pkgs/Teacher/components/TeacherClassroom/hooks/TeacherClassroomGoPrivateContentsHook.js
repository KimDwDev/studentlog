import { useCallback } from "react"
import { useNavigate } from "react-router-dom"

export const useTeacherClassroomGoPrivateContentsHook = () => {
  const navigate = useNavigate()

  const clickGoContentsClassroomPage = useCallback((event) => {
    if (event.target.className === "c9 subjectmanageClassName") {
      const class_id = event.target.closest(".subjectmanage-contentlist-row").getAttribute("data-classid")
      navigate(`/teacher/${class_id}/curriculum/contents`)
    }

  }, [ navigate ])

  return { clickGoContentsClassroomPage }
}