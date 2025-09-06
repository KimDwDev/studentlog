import { useTeacherHeaderGoMainHook } from "../hooks"

// 이미지
import SubjectManageLogo from "../assets/img/SubjectManage-logo.png"

export const TeacherHeaderTop = () => {
  const { clickSubjectManageLogo } = useTeacherHeaderGoMainHook()

  return (
    <div className="subjectmanage-header">
      <img id = "subjectManageLogo" className="subjectmanage-logo-icon" onClick = {clickSubjectManageLogo} alt="" src={ SubjectManageLogo } />
    </div>
  )
}