import { useSignUpInitGoTypeHook } from "../hooks"


export const SignUpInitBody = () => {
  const { clickGoUserTypeBtn } = useSignUpInitGoTypeHook()

  return (
    <div className="signup1-selecttype-body">
      <b>가입 유형을 선택해 주세요!</b>
      <div className="signup1-selecttype-form">
        <div onClick={clickGoUserTypeBtn} id="signUpInitBodyGoStudent" className="signup1-selecttype-btn">
            학생으로 가입하기
        </div>
        <div onClick={clickGoUserTypeBtn} id ="signUpInitBodyGoTeacher" className="signup1-selecttype-btn">
            선생님으로 가입하기
        </div>
      </div>
    </div>
  )
}