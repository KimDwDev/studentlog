import { useContext } from "react"
import "./assets/css/TeacherContents.css"
import { TeacherContentsHeader, TeacherCurriculum, TeacherNotice, TeacherShareFile, TeacherStartStudy, TeacherStudent } from "./components"
import { useTeacherContentsGetClassIdAndUrlTypeHook, useTeacherContentsGetTeacherClassRoomDetailHook } from "./hooks"
import { MainContext } from "../../../../App"

export const TeacherContents = () => {
  const { classId, urlType } = useTeacherContentsGetClassIdAndUrlTypeHook()
  const { computerNumber,setComputerNumber } = useContext(MainContext)
  const { classroomDetail } = useTeacherContentsGetTeacherClassRoomDetailHook(classId, computerNumber, setComputerNumber)

  return (
    <div className = "tutorspace-container">

      {/* 콘텐츠 컨테이너에 메인헤더 */}
      <TeacherContentsHeader category = { classroomDetail["category"] } subject_name = {classroomDetail["subject_name"]} classId = {classId} urlType = {urlType} />

      {/* url 타입에 따라 변한다  */}
      { 
        urlType === "curriculum" ? <TeacherCurriculum category = { classroomDetail["category"] } subject_name = {classroomDetail["subject_name"]} /> : urlType === "notice" ? <TeacherNotice classId = {classId} computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} /> :  urlType === "file" ? <TeacherShareFile  classId = {classId} computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} /> : urlType === "study" ? <TeacherStartStudy classId = {classId} computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} /> :  urlType === "student" ? <TeacherStudent /> : <></>
      }  

    </div>
  )
}