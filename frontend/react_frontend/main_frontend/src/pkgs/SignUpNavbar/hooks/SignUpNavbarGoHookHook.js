import { useCallback } from "react"

export const useSignUpNavbarGoHomeHook = () => {

  const frontend_url = process.env.REACT_APP_FRONTEND_URL

  const clickBigLogoBtn = useCallback((event) => {
    if (event.target.className === "mainlogo-icon-big") {
      window.location.href = `${frontend_url}`
    }

  }, [ frontend_url ])

  return { clickBigLogoBtn }
}