import mainLogo from "../assets/img/mainlogo.png"
import { useNavbarGoUrlBtnHook } from "../hooks"

export const NavbarLeft = () => {
  const { clickNavbarGoBtn } = useNavbarGoUrlBtnHook()

  return (
    <div className="headerleft">
      {/* 메인 로고가 들어가는 부분 */}
      <div className="mainlogo-wraper">
        <img id = "mainNavbarLogoBtn" className="mainlogo-icon" alt="" src= {mainLogo} onClick = { clickNavbarGoBtn } />
      </div>

      {/* 홈과 컨텐츠가 들어가는 부분 */}
      <div className="headerleft-nav">
        <b id ="mainNavBarHomebtn" className="nav-btn" onClick = { clickNavbarGoBtn }>홈</b>
        <b id = "mainNavbarContentBtn" className="nav-btn" onClick = { clickNavbarGoBtn }>콘텐츠</b>
      </div>

    </div>
  )
}