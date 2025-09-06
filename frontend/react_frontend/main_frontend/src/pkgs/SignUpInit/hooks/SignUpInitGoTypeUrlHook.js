import { useCallback } from "react"
import { useNavigate } from "react-router-dom"

export const useSignUpInitGoTypeHook = () => {
  const navigate = useNavigate()

  const clickGoUserTypeBtn = useCallback((event) => {
    if (event.target.id === "signUpInitBodyGoStudent") {
      navigate("/signup/term/student/")
    } else if ( event.target.id === "signUpInitBodyGoTeacher" ) {
      navigate("/signup/term/teacher/")
    }

  }, [ navigate ])

  return { clickGoUserTypeBtn }
}