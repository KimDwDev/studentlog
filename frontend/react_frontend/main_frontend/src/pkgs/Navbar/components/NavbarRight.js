import { useNavbarClickToggleBtnHook, useNavbarGetEmailHook, useNavbarGetProfileHook, useNavbarGoProfileHook, useNavbarLogoutBtnHook, useNavbarRightGetUserNameHook, useNavbarRightGoUrlBtnHook, useNavbarRightGoUrlBtnVer2Hook } from "../hooks"

import ICON from "../assets/img/ICON.png"
import navtoggle from "../assets/img/nav-toggle.svg"
import profileBaseImg from "../assets/img/AccountPage-profile-img.svg"

export const NavbarRight = () => {
  const { clickNavbarRightBtn } = useNavbarRightGoUrlBtnHook()
  const { computerNumber, clickToggle, clickToggleBtn, setComputerNumber } = useNavbarClickToggleBtnHook()
  const { userEmail } = useNavbarGetEmailHook(computerNumber, setComputerNumber)
  const { clickLogoutBtn } = useNavbarLogoutBtnHook(computerNumber, setComputerNumber)
  const { clickMenuToggle, clickMenuToggleBtn, clickTeacherLmsBtn } = useNavbarRightGoUrlBtnVer2Hook(computerNumber)
  const { profileImg } = useNavbarGetProfileHook(computerNumber, setComputerNumber)
  const { clickEmailBtn } = useNavbarGoProfileHook()
  const { userName } = useNavbarRightGetUserNameHook(computerNumber, setComputerNumber)

  return (
    <div className="headerright">
      {/* 로그인 또는 회원가입을 할 수 있는 부분 로그인 되면 해야할 부분도 넣어야 함 */}
      <div className="headerright-nav">
        <img id = "navToggleMenuIcon" className="nav-toggle-icon" alt="" src={ navtoggle } onClick = {clickMenuToggleBtn} />
        {
          clickMenuToggle &&
          <div className="toggle-container">
          <div className="toggle-btn">
            <b id="teacherLmsBtn" className="lms" onClick={clickTeacherLmsBtn}>LMS입장하기</b>
          </div>
          <div className="toggle-sep">
            <div className="toggle-sep-child">
            </div>
          </div>
          <div className="toggle-btn">
            <b className="lms">AI생기부 작성 </b>
          </div>
        </div>
        }
        {
          computerNumber && computerNumber !== "" ?
          <>
            <img id="navbarUserProfileImg" className="squared-menu-icon" onClick = {clickToggleBtn} alt="" src={
              profileImg !== "" ? profileImg : ICON} />
            {
            clickToggle && userEmail &&
              <div className="navbar-dropdown-menu">
                <div className="navbar-dropdown-top">
                  <div className="navbar-dropdown-usermail">{userEmail}</div>
                  <img className="navbar-dropdown-usericon" src= { profileImg ? profileImg : profileBaseImg } alt = "프로필이미지" />
                  <div className="navbar-dropdown-userhi">안녕하세요, {userName}님</div>
                </div>
                <div className="navbar-dropdown-menus">
                  <div className = "userEmailBtn" onClick={clickEmailBtn}>계정 관리</div>
                  <div className = "dropdown-menubtn dropdown-menubtn2" id = "navbarRightLogoutBtn" onClick = {clickLogoutBtn}>로그아웃</div>
                </div>
              </div>
            }
          </>:
          <b id = "navbarRightLoginBtn" className="nav-btn" onClick = {clickNavbarRightBtn}>로그인</b>
        }
      </div>
    </div>
  )
}