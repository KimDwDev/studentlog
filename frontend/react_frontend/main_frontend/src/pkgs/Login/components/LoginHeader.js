import { useLoginHeaderClickUserTypeBtnHook } from "../hooks"

export const LoginHeader = ({ setUserType }) => { 
  const { clickUserType, userTypeBtnColor } = useLoginHeaderClickUserTypeBtnHook(setUserType)

  return (
    <div className="signin-form-top">
      <div>
        <b>로그인!</b>
        <div className="signin-form-top-ment-body">
            사용자 유형을 선택 후 <br />
            가입하신 계정으로 로그인 해주세요!
        </div>
      </div>

      <div className="signin-form-top-type">
        <div id="loginHeaderUserTypeBtnStudent" className="signin-form-type" 
          onClick = {clickUserType}
          style = {{ 
          backgroundColor : userTypeBtnColor["student"]
         }}>
            학생
        </div>
        <div id="loginHeaderUserTypeBtnTeacher" className="signin-form-type" 
          onClick = {clickUserType}
          style = {{
          backgroundColor : userTypeBtnColor["teacher"]
        }}>
            선생님
        </div>
        <div id="loginHeaderUserTypeBtnAdmin" className="signin-form-type" 
          onClick = {clickUserType}
          style = {{
          backgroundColor : userTypeBtnColor["admin"]
        }}>
            관리자
        </div>
      </div>
    </div>
  )
}