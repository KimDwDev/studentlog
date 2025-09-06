import "./assets/css/TeacherStartStudy.css"

import { TeacherStartStudyForm } from "./components"

export const TeacherStartStudy = ({ classId, computerNumber, setComputerNumber }) => {

  return (
    <div className="write-container">

      {/* 챕터와 토픽을 고르는 장소 */}
      <TeacherStartStudyForm classId = {classId} computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} />

    </div>
  )
}