import { useEffect } from "react"

export const useTeacherNoticeSetNumberListHook = ( totalNumber, setNumberList ) => {
  useEffect(() => {

    let number = 0
    const quotient = Math.floor(totalNumber/5)
    const remainder = totalNumber % 5

    if (remainder !== 0) {
      number += 1
    }
    number += quotient

    const numberData = []
    for (let idx = 1; idx <= number; idx++ ) {
      numberData.push(idx)
    }

    setNumberList(numberData)

  }, [ totalNumber, setNumberList ])
}