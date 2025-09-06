import "./assets/css/SignUpFinal.css"
import { SignUpFinalForm, SignUpFinalHeader } from "./components"
import { useSignUpFinalGetUserTypeAndTermAgree3Hook } from "./hooks"


export const SignUpFinal = () => {
  const { userType, termAgree3 } = useSignUpFinalGetUserTypeAndTermAgree3Hook()

  return (
    <div className = "signup3-student">
      
      <div className="signup3-student-body">

        {/* 회원 정보에 대한 게시글 학생과 선생님이 다름 */} 
        <SignUpFinalHeader userType = {userType} />

        {/* 본격적으로 회원가입이 이루어지는 폼 */}
        <SignUpFinalForm userType = {userType} termAgree3 = {termAgree3} />

      </div>
    </div>
  )
}