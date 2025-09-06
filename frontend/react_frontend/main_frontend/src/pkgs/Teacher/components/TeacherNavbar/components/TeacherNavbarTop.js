import { useContext } from "react"
import { MainContext } from "../../../../../App"
import { useTeacherNavbarGetProfileImgHook, useTeacherNavbarGetUserNameHook, useTeacherNavbarGoProfilePageHook } from "../hooks"

// 이미지
import SubjectManageProfile from "../assets/img/SubjectManage-profile-img.svg"
import school from "../assets/img/school.svg"

export const TeacherNavbarTop = () => {

  const { computerNumber, setComputerNumber, userType } = useContext(MainContext)
  const { teacherName } = useTeacherNavbarGetUserNameHook(computerNumber, setComputerNumber)
  const { userProfileImg } = useTeacherNavbarGetProfileImgHook(computerNumber, setComputerNumber)
  const { clickProfileImg } = useTeacherNavbarGoProfilePageHook(userType)

  return (
    <div className="subjectmanage-ntop">
      {/* 강사 글 */}
      <div className="subjectmanage-tutor-header">
        <img className="school-icon" alt="" src={school} />
        
        <b className="c">강사</b>
      </div>
      {/* 프로필 이미지 */}
      <div className="subjectmanage-profile">
        <img className="subjectmanage-profile-img-icon" onClick = {clickProfileImg} alt="" src={ userProfileImg ? userProfileImg : SubjectManageProfile } />
        
        <div className="subjectmanage-nav-menu-title">
          <b className="c">{teacherName}</b>
        </div>
      </div>
    </div>
  )
}