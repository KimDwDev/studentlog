import { useEffect, useState } from "react"
import { TeacherNoticeGetNoticeListFetch } from "../functions"


export const useTeacherNoticeGetNoticeListHook = ( computerNumber, setComputerNumber, classId, changeForm ) => {
  const [ currentNumber, setCurrentNumber ] = useState(1)
  const [ noticeList, setNoticeLists ] = useState([])
  const [ numberList, setNumberList ] = useState([])
  const [ totalNumber, setTotalNumber ] = useState(0)

  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/notice/list`
    const getNoticeData = async ( url, datas, computerNumber, setComputerNumber ) => {

      const response = await TeacherNoticeGetNoticeListFetch(url, datas, computerNumber, setComputerNumber)

      if (response) {
        setNoticeLists(response["notice_lists"])
        setTotalNumber(response["notice_numbers"])
      }

    }

    if (computerNumber && classId && currentNumber) {
      const data = {
        "class_id" : classId,
        "notice_number" : currentNumber,
      }

      getNoticeData(url, data, computerNumber, setComputerNumber)
    }

  },[ computerNumber, classId, currentNumber, setComputerNumber, changeForm ])


  return { setCurrentNumber, noticeList, numberList, setNumberList, totalNumber }
}