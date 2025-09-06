import { useCallback, useContext, useState } from "react"
import { MainContext } from "../../../App"
import { useNavigate } from "react-router-dom"

export const useNavbarRightGoUrlBtnVer2Hook = ( computerNumber ) => {
  const [ clickMenuToggle, setClickMenuToggle ] = useState(false)
  const { userType } = useContext(MainContext)

  const clickMenuToggleBtn = useCallback((event) => {
    if (event.target.id === "navToggleMenuIcon") {
      setClickMenuToggle((prevBool) => !prevBool)
    }
  }, [ ])

  const frontend_url = process.env.REACT_APP_FRONTEND_URL
  const navigate = useNavigate()

  const clickTeacherLmsBtn = useCallback((event) => {
    if (event.target.id === "teacherLmsBtn") {
      try {
        if (userType === "STUDENT") {
          navigate("/nocontent/")
          throw new Error("아직 준비되지 않은 서비스 입니다.")
        }
  
        if (computerNumber) {
          const url = `${frontend_url}/teacher/main`
          window.location.href = url
        } else {
          alert("로그인 한 유저만 이용이 가능합니다")
        }
      } catch (err) {
        throw err
      }
    }
  }, [ frontend_url, computerNumber, navigate, userType ])

  return { clickMenuToggle, clickMenuToggleBtn, clickTeacherLmsBtn }
}