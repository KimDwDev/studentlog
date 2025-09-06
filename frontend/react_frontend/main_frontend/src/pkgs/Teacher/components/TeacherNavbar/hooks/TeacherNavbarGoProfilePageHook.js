import { useCallback } from "react"

export const useTeacherNavbarGoProfilePageHook = ( userType ) => {
  const clickProfileImg = useCallback((event) => {
    if (event.target.className === "subjectmanage-profile-img-icon") {
      window.location.href = `/profile/${ String(userType).toLowerCase()}`
    }

  }, [ userType ])

  return { clickProfileImg }
}