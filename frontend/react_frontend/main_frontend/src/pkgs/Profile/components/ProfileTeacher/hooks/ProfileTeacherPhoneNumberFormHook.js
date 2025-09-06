import { useCallback, useState } from "react"
import { ProfileTeacherPhoneNumberFetch } from "../functions"

export const useProfileTeacherPhoneNumberFormHook = (phoneLists, computerNumber, setComputerNumber) => {
  const [ phoneErrorMsg, setPhoneErrorMsg ] = useState(undefined)
  const clickChangePhoneNumberBtn = useCallback(async (event) => {
    if (event.target.className === "changePhoneNumberBtn") {
      if (phoneLists && phoneLists.length === 3) {
        const phone = phoneLists[0] + phoneLists[1] + phoneLists[2]

        if (phone.length === 11) {
          const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
          const url = `${go_backend_url}/auth/profile/modify/phone`
          const data = {
            "user_phone" : phone
          }
          if (computerNumber) {
            const response = await ProfileTeacherPhoneNumberFetch(url, data, computerNumber, setComputerNumber)
            if (response) {
              alert(response["message"])
            }
          }

          setPhoneErrorMsg(undefined)
        } else {
          const phoneList = [ "첫번째" , "두번째", "세번째" ]
          for (let idx = 0; idx < 3; idx ++ ) {
            if (idx !== 0) {
              if (phoneLists[idx].length !== 4) {
                setPhoneErrorMsg(`${phoneList[idx]} 전화번호는 4글자 입니다`)
                break
              } 
            } else {
              if (phoneLists[idx].length !== 3) {
                setPhoneErrorMsg(`${phoneList[idx]} 전화번호는 3글자 입니다`)
                break
              }
            }
          }
        }
      }
    }
  }, [ phoneLists, computerNumber, setComputerNumber ])

  return { phoneErrorMsg, clickChangePhoneNumberBtn }
}