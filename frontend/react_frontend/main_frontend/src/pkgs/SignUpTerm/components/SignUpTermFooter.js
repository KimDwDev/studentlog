import { useSignUpTermFooterCheckBoolHook } from "../hooks"


export const SignUpTermFooter = ({ termDic, userType }) => {
  const { clickNextBtn } = useSignUpTermFooterCheckBoolHook(termDic, userType)

  return (
    <div id = "signUpTermFooterNextBtn" onClick={clickNextBtn} className="signup2-terms-body-btn">
      다음
    </div>
  )
}