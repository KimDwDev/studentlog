import "./assets/css/ProfileTeacher.css"
import { ProfileTeacherCoupon, ProfileTeacherMain, ProfileTeacherPassword } from "./components"

export const ProfileTeacher = ({ computerNumber, setComputerNumber }) => {
  return (
    <div className="accountpage-pinformation">

      {/* 메인 자료 보여주기 */}
      <ProfileTeacherMain computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} />

      {/* 비밀번호 변경 */}
      <ProfileTeacherPassword computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} />

      {/* 쿠폰 입력 */}
      <ProfileTeacherCoupon computerNumber = {computerNumber} setComputerNumber = {setComputerNumber}/>
    </div>
  )
}