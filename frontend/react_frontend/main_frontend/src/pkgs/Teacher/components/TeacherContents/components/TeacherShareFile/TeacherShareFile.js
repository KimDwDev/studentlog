import { useState } from "react"
import "./assets/css/TeacherShareFile.css"
import { TeacherShareFileForm, TeacherShareFileList } from "./components"

export const TeacherShareFile = ({ classId, computerNumber, setComputerNumber }) => {
  const [ changeForm, setChangeForm ] = useState(false)

  return (
    <div className="write-container">

      {/* 자료 입력 */}
      <TeacherShareFileForm classId = {classId} computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} setChangeForm = {setChangeForm} />

      {/* 파일 보기 */}
      <TeacherShareFileList classId = {classId} computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} changeForm = {changeForm} setChangeForm = {setChangeForm} />
    </div>
  )
}