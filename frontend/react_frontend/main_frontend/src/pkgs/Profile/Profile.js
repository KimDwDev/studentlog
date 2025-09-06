import { useContext } from "react"
import "./assets/css/Profile.css"

import { ProfileHeader, ProfileMid, ProfileTeacher } from "./components"
import { ProfileHeaderTop } from "./components/ProfileHeader/components"
import { useProfileGetUserTypeHook } from "./hooks"
import { MainContext } from "../../App"

export const Profile = () => {
  const { userType } = useProfileGetUserTypeHook()
  const { computerNumber, setComputerNumber } = useContext(MainContext)

  return (
    <div className="accountpage-frame">
      <div className="accountpage-container">
        {/* 이름 적혀 있음 */}
        <ProfileHeaderTop />

        <div className="accountpage-element">
          {/* 프로필 사진을 변경하고 볼수 있는 장소 */}
          <ProfileHeader computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} />

          {/* 프로필 사진과 경계선 */}
          <ProfileMid />
          
          {/* 프로필 내용 */}
          {
            userType === "teacher" ? <ProfileTeacher computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} /> : <></>
          }
        </div>
      </div>
    </div>
  )
}