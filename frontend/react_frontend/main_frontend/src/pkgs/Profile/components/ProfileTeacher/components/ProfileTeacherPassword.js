import { useProfileTeacherModifyPasswordHook } from "../hooks"


export const ProfileTeacherPassword = ({ computerNumber, setComputerNumber }) => {
  const { register, handleSubmit, errors, onSubmit } = useProfileTeacherModifyPasswordHook(computerNumber, setComputerNumber)

  return (
    <div className="accountpage-component2">
      <form onSubmit = {handleSubmit(onSubmit)}>
        {/* 비밀번호 입력 */}
        <div className="accountpage-component1">
          <div className="accountpage-component1-title">
            <b className="a">비밀번호 재설정</b>
          </div>
          <div className="accountpage-component1-body4">
            <div>기존 비밀번호</div>
            <input 
              {...register("origin_password")}
              type = "password"
            />
          </div>
          <div className="accountpage-component1-body4">
            <div>새 비밀번호</div>
            <input 
              {...register("new_password")}
              type = "password"
            />
          </div>
        </div>

        {/* 비밀번호 확인 */}
  
        <div className="accountpage-component1-body4">
            <div>비밀번호 확인</div>
            <input 
              {...register("new_confirm_password")}
              type = "password"
            />
        </div>
       

        {/* 설명과 함께 변경 버튼 */}
        <div className="accountpage-password-container">
          <div>{
              errors.origin_password?.message ? <p className="pw-error">{errors.origin_password.message}</p> : 
              errors.new_password?.message ? <p className="pw-error">{errors.new_password.message}</p> : 
              errors.new_confirm_password?.message && <p className="pw-error">{errors.new_confirm_password.message}</p>
            }</div>

          <button type = "submit">변경</button>

        </div>
      </form>
    </div>
  )
}