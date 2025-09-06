import { useCallback } from "react"
import { useNavigate } from "react-router-dom"

export const useSignUpTermFooterCheckBoolHook = (termDic, userType) => {
  const navigate = useNavigate()

  const clickNextBtn = useCallback((event) => {
    if (event.target.id === "signUpTermFooterNextBtn" ){

      const dicNames = Object.keys(termDic)

      try {
        dicNames.forEach((dicName, idx) => {
          if (idx < 2) {
            if (!termDic[dicName]) {
              alert("필수 사항은 동의해주셔야 합니다")
              throw new Error(`필수 ${idx+1} 동의 안함`)
            }
          }
        })

        navigate(`/signup/term/${userType}/final/term=${termDic[dicNames[2]]}`)
      } catch (err) {
        throw err
      }
    }
  }, [ termDic, userType, navigate ])

  return { clickNextBtn }
}