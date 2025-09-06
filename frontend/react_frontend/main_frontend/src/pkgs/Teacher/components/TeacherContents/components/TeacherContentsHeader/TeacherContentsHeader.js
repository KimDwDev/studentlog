import "./assets/css/TeacherContentsHeader.css"
import { TeacherContentsHeaderMenu, TeacherContentsHeaderTop } from "./components"

export const TeacherContentsHeader = ({ category, subject_name, classId, urlType }) => {
  
  return (
    <div className="tutorspace-header">
      <b className="subjectlist-goback">&lt; 수업 목록으로 돌아가기</b>
      <div className="tutorspace-header-bottom">

        {/* 수업 고르기 */}
        <TeacherContentsHeaderMenu classId = {classId} urlType = {urlType} />

        {/* 카테고리 과목 이름 */}
        <TeacherContentsHeaderTop category={category} subject_name={subject_name} />
      </div>
    </div>
  )
}