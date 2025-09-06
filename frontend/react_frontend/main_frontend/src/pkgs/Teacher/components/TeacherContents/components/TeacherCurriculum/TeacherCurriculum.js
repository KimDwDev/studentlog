import "./assets/css/TeacherCurriculum.css"
import { TeacherCurriculumForm } from "./components"

export const TeacherCurriculum = ({ category, subject_name }) => {

  return (
    <div className="curriculum-container">
      <TeacherCurriculumForm  category = {category} subject_name = {subject_name} />
    </div>
  )
}