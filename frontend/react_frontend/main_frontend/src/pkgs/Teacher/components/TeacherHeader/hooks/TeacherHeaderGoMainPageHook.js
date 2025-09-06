import { useCallback } from "react"

export const useTeacherHeaderGoMainHook = () => {
  const clickSubjectManageLogo = useCallback((event) => {
    if (event.target.id === "subjectManageLogo") {
      window.location.href = "/"
    }
  }, [])

  return { clickSubjectManageLogo }
}