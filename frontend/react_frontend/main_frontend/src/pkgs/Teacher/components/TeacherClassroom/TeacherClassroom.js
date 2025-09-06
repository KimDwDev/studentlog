import "./assets/css/TeacherClassroom.css"

import { TeacherClassroomList, TeacherClassroomMenu, TeacherClassroomSearch } from "./components"
import { MainContext } from "../../../../App"

import { useContext } from "react"
import { useTeacherClassroomGetAllClasseoomHook } from "./hooks"

export const TeacherClassroom = ({ setClassroomNumber }) => {
  const { computerNumber, setComputerNumber } = useContext(MainContext)
  const { contentsList, setContentsList } = useTeacherClassroomGetAllClasseoomHook(computerNumber, setComputerNumber)

  return (
    <div className="subjectmanage-contentlist-cont">
      {/* 검색이 이루어지는 폼 */}
      <TeacherClassroomSearch setContentsList = {setContentsList} computerNumber={computerNumber} setComputerNumber={setComputerNumber}/>

      <div className="subjectmanage-contentlist">
        {/* 리스트 제목 */}
        <TeacherClassroomMenu />

        {/* 내용 */}
        <TeacherClassroomList contentsList = {contentsList} computerNumber ={ computerNumber } setComputerNumber={ setComputerNumber } setContentsList = {setContentsList} setClassroomNumber = {setClassroomNumber} />
      </div>
    </div>
  )
}