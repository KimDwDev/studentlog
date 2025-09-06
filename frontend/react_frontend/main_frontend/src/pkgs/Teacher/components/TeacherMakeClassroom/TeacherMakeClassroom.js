import { useContext } from "react"
import "./assets/css/TeacherMakeClassroom.css"
import { TeacherMakeClassroomForm } from "./components"
import { MainContext } from "../../../../App"

export const TeacherMakeClassroom = () => {
  const { computerNumber, setComputerNumber } = useContext(MainContext)

  return (
    <div className="subjectgen-container">
      <TeacherMakeClassroomForm computerNumber = {computerNumber} setComputerNumber = { setComputerNumber } />
    </div>
  )
}