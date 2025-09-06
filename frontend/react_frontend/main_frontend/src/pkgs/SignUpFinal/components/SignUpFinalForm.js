import { useSignUpFinalFormHook } from "../hooks"

export const SignUpFinalForm = ({ userType, termAgree3 }) => {
  const { register, handleSubmit, errors, onSubmit } = useSignUpFinalFormHook(userType, termAgree3)

  return (
    <form onSubmit = {handleSubmit(onSubmit)}>
      <div className="signup3-student-body-form">
        <div className="signup3-student-body-inputform">
          <div>이메일</div>
          <input 
            className="signup3-student-body-input"
            type = "text"
            {...register("email")}
          />
          {
            errors.email?.message && <p className="signup-error-message">{errors.email.message}</p>
          }
        </div>
        <div className="signup3-student-body-inputform">
          <div>비밀번호</div>
          <input 
            className = "signup3-student-body-input"
            type = "password"
            {...register("password")}
          />
          {
            errors.password?.message && <p className="signup-error-message">{errors.password.message}</p>
          }
        </div>
        <div className="signup3-student-body-inputform">
          <div>비밀번호 확인</div>
          <input 
            className="signup3-student-body-input"
            type = "password"
            {...register("confirm_password")}
          />
          {
            errors.confirm_password?.message && <p className="signup-error-message">{errors.confirm_password.message}</p>
          }
        </div>
        <div className="signup3-student-body-inputform">
          <div>이름</div>
          <input 
            type = "text"
            className = "signup3-student-body-input"
            {...register("user_name")}
          />
          {
            errors.user_name?.message && <p className="signup-error-message">{errors.user_name.message}</p>
          }
        </div>
        <div className="signup3-student-body-inputform">
          <div>생년월일(-제외)</div>
          <input 
            className = "signup3-student-body-input"
            type = "date"
            {...register("user_birthday")}
          />
          {
            errors.user_birthday?.message && <p className="signup-error-message">{errors.user_birthday.message}</p>
          }
        </div>
      </div>

      <button 
      type = "submit"
      className="signup3-student-btn">
          가입완료
      </button>
    </form>
  )
}