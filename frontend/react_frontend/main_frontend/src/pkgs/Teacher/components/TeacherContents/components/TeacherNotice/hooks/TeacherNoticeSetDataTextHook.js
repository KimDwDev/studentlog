import { useEffect, useState } from "react"

export const useTeacherNoticeSetDataTextHook = (dataList) => {
  
  const [ dataText, setDataText ] = useState("")

  useEffect(() => {
    if (dataList && dataList.length > 0) {
      if (dataList.length > 1) {
        setDataText(`${dataList[0]} 외${dataList.length - 1}`)
      } else {
        setDataText(dataList[0])
      }
    }

  }, [ dataList ])

  return { dataText }
}