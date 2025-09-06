import { useState } from "react"
import "./assets/css/Login.css"
import { LoginHeader, LoginForm } from "./components"

export const Login = () => {
  const [ userType, setUserType ] = useState("STUDENT")

  return (
    <div className = "signin">
      <div className="signin-form">
        {/* 로그인에 헤더 */}
        <LoginHeader setUserType = {setUserType} />

        {/* 로그인 폼 */}
        <LoginForm userType = {userType} />

      </div>
    </div>
  )
}