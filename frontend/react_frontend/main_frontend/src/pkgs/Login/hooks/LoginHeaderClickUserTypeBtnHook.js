import { useCallback, useState } from "react"

export const useLoginHeaderClickUserTypeBtnHook = (setUserType) => {
    // 눌렀을때 색깔 확인 
    const [ userTypeBtnColor, setUserTypeBtnColor ] = useState({
      "student" : "#9780cb",
      "teacher" : "",
      "admin" : "",
    })
  
    const ChangeColorUserTypeBtn = (color) => {
      Array.from(["student", "teacher", "admin"]).forEach((dicName) => {
        setUserTypeBtnColor((prevDic) => {
          if (dicName === color) {
            prevDic[dicName] = "#9780cb"
          } else {
            prevDic[dicName] = ""
          }
          return prevDic
        })
      })
    }
  
    const clickUserType = useCallback(( event ) => {
      if (event.target.id === "loginHeaderUserTypeBtnStudent") {
        setUserType("STUDENT")
        ChangeColorUserTypeBtn("student")
      } else if (event.target.id === "loginHeaderUserTypeBtnTeacher") {
        setUserType("TEACHER")
        ChangeColorUserTypeBtn("teacher")
      } else if (event.target.id === "loginHeaderUserTypeBtnAdmin") {
        setUserType("ADMIN")
        ChangeColorUserTypeBtn("admin")
      } 
  
    }, [ setUserType ])

    return { userTypeBtnColor, clickUserType }
}