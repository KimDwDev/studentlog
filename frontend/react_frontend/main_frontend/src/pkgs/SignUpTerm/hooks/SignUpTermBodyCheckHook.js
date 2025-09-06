import { useCallback } from "react"

export const useSignUpTermBodyCheckHook = (setTermDic) => {
  const clickCheckBtn = useCallback((event) => {

    const targetId = event.target.id

    setTermDic((prevDic) => {

      const dicNames = Object.keys(prevDic)

      dicNames.forEach((dicName, idx) => {
        if ( targetId === `userTermCheck${idx+1}` ) {
          prevDic[dicName] = event.target.checked 
        }
      })

      return prevDic

    })

  },[ setTermDic ])

  return { clickCheckBtn }
}