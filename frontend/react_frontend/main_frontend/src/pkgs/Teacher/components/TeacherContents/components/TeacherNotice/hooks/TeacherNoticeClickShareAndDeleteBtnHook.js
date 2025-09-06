import { useCallback } from "react"
import { TeacherNoticeDeleteFetch } from "../functions"

export const useTeacherNoticeClickShareAndDeleteBtnHook = (computerNumber, setComputerNumber, setChangeForm) => {
  const clickNoticeShareAndDeleteBtn = useCallback( async (event) => {
    if (event.target.className === "noticeDeleteBtn") {
      const divBox = event.target.closest("#noticeDiv")
      const notice_id = divBox.getAttribute("data-noticeid")
      const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
      const url = `${go_backend_url}/auth/notice/delete`

      const data = {
        notice_id 
      }

      if (computerNumber) {
        const response = await TeacherNoticeDeleteFetch(url, data, computerNumber, setComputerNumber)
        if (response) {
          alert(response["message"])
          setChangeForm(prev => !prev)
        }
      }
    }
  },[ computerNumber, setComputerNumber, setChangeForm ])

  return { clickNoticeShareAndDeleteBtn }
}