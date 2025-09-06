import { useLoginFormHook, useLoginGoSignUpHook } from "../hooks"

export const LoginForm = ({ userType }) => {
  const { register, handleSubmit, errors, onSubmit } = useLoginFormHook(userType)
  const { clickSignUpInit } = useLoginGoSignUpHook()

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="signin-form-mid">
        <div className="signin-form-mid-form">
          이메일
          <div className="signin-form-mid-input">
            <input 
              type = "text"
              { ...register("email") }
              placeholder = "이메일"
            />
            {
              errors.email?.message && <p className="signin-error-message">{errors.email.message}</p>
            }
          </div>
        </div>
        <div className="signin-form-mid-form">
          비밀번호
          <div className="signin-form-mid-input">
            <input 
              type = "password"
              { ...register("password") }
              placeholder = "비밀번호"
            />
            {
              errors.password?.message && <p className="signin-error-message">{errors.password.message}</p>
            }
          </div>
        </div>
        <div className="forget-btn">비밀번호를 잊으셨나요?</div>
      </div>

      <div className="signin-form-bottom">
        <button type="submit" className="signin-btn">
            로그인
        </button>
        <div id = "LoginGoSignUpBtn" 
        onClick = {clickSignUpInit}
        style={ { color : "#0098ed" } } 
        className = "signin-gosignup" >회원가입 하러가기!</div>
      </div>
    </form>
  )
}