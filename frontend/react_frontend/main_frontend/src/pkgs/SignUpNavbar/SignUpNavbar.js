import { useSignUpNavbarGoHomeHook } from "./hooks"

// css
import "./assets/css/SignUpNavbar.css"

// img
import mainlogo_big from "./assets/img/mainlogo_big.png"

export const SignUpNavbar = () => {
  const { clickBigLogoBtn } = useSignUpNavbarGoHomeHook()

  return (
    <div className="signupheader">
      <img className="mainlogo-icon-big" alt="" src={ mainlogo_big } onClick = {clickBigLogoBtn} />
    </div>
  )
}