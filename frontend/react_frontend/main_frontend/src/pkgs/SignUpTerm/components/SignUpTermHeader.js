import { useSignUpTermHeaderAllCheckHook } from "../hooks"


export const SignUpTermHeader = ({ setTermDic }) => {
  const { allCheck, checkAllAgreeBtn } = useSignUpTermHeaderAllCheckHook(setTermDic)

  return (
    <div className="signup2-terms-form1">
      <input 
        type = "checkbox"
        className = "unchecked-checkbox-icon"
        defaultChecked = {false}
        value = {allCheck}
        onInput = {checkAllAgreeBtn}
      />

      <div className="signup2-terms-form1-textwraper">
        <div><b>전체 동의하기</b></div>
        <div className="signup2-terms-form1-text">
          <div>마케팅 정보 수신(선택) 동의를 포함합니다. <br />
            </div>
        </div>
      </div>
    </div>
  )
}