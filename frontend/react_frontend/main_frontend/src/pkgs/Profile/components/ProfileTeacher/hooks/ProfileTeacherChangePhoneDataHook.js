import { useCallback } from "react"

export const useProfileTeacherChangePhoneDataHook = (setPhoneLists) => {
  const changeData = useCallback((event) => {
    const numberLists = Array.from(["firstPhoneNumber", "middlePhoneNumber", "lastPhoneNumber"])
    const eventName = event.target.className

    numberLists.forEach((number, idx) => {
      if (eventName === number) {
        const userData = event.target.value
        setPhoneLists(( prevData ) => {
          const newData = [ ...prevData ]
          newData[idx] = userData
          return newData
        })
      }
    })

  }, [ setPhoneLists ])

  return { changeData }
}