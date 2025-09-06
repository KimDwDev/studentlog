import { useCallback } from "react"

export const useLoginGoSignUpHook = () => {
  
  const clickSignUpInit = useCallback((event) => {
    if (event.target.id === "LoginGoSignUpBtn") {
      const frontend_url = process.env.REACT_APP_FRONTEND_URL

      window.location.href = `${frontend_url}/signup/`
    }

  }, [ ])

  return { clickSignUpInit }
}