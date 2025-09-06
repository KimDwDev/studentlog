import { useCallback, useRef, useState } from "react"

export const useSignUpTermHeaderAllCheckHook = (setTermDic) => {
  const [ allCheck, setAllCheck ] = useState(false)

  const checkBox = useRef(null)

  const checkAllAgreeBtn = useCallback((event) => {
    setAllCheck(prevCheck => !prevCheck)

    setTermDic((prevDic) => {

      const dicNames = Object.keys(prevDic)


      Array.from(dicNames).forEach(dicName => {
        if (event.target.value === "true") {
          prevDic[dicName] = false
        } else if (event.target.value === "false") {
          prevDic[dicName] = true
        }
      })

      return prevDic
    })

    checkBox.current = document.querySelectorAll(".uncheckBox")

    Array.from(checkBox.current).forEach((checkBoxOne) => {
      checkBoxOne.checked = !allCheck
    })

  }, [ setTermDic, allCheck ])

  return { allCheck, checkAllAgreeBtn }
}