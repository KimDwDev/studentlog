import { useCallback } from "react"
import { useNavigate } from "react-router-dom"

export const useTeacherNavbarGoClassroomListUrlHook = () => {
  const naviagte = useNavigate()
  const cliclGoUrlNavbarBtn = useCallback((event) => {
    if (event.target.id === "teacherNavbarClassListBtn") {
      naviagte("/teacher/main")
    } else if (event.target.id === "teacherNavbarClassMakeBtn") {
      naviagte("/teacher/make")
    }

  }, [ naviagte ])

  return { cliclGoUrlNavbarBtn }
}