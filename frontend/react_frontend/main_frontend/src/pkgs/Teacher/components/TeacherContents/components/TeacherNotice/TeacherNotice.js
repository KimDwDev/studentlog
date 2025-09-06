import { useState } from "react"
import "./assets/css/TeacherNotice.css"
import { TeacherNoticeForm, TeacherNoticeList } from "./components"

export const TeacherNotice = ({ classId, computerNumber, setComputerNumber }) => {
  const [ changeForm, setChangeForm ] = useState(false)

  return (
    <div className="write-container">
      {/* 데이터 생성 폼 */}
      <TeacherNoticeForm classId = {classId} computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} setChangeForm= {setChangeForm} />

      {/* 데이터 리스트 */}
      <TeacherNoticeList classId = {classId} computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} changeForm = {changeForm} setChangeForm= {setChangeForm} />
    </div>
 )}