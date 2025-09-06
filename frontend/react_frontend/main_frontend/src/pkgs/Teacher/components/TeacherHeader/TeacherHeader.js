import { useContext } from "react"
import "./assets/css/TeacherHeader.css"
import {  TeacherHeaderMid, TeacherHeaderTop } from "./components"
import { MainContext } from "../../../../App"

export const TeacherHeader = ({urlName, classroomNumber}) => {
  const { computerNumber, setComputerNumber } = useContext(MainContext)

  return (
    <>
    {/* 선생님 페이지에 머리 담당 */}
    <TeacherHeaderTop />

    {/* 선생님 페이지에 중간 담당 */}
    <TeacherHeaderMid urlName = {urlName} classroomNumber = { classroomNumber } computerNumber = {computerNumber} setComputerNumber = { setComputerNumber }/>

    </>
  )
}