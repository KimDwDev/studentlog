import "./assets/css/TeacherNavbar.css"

// 컴퍼넌트
import { TeacherNavbarTop, TeacherNavbarMenu } from "./components"

export const TeacherNavbar = () => {
  return (
    <div className="subjectmanage-nav-frame">

      <TeacherNavbarTop />
      <TeacherNavbarMenu />
    
    </div>
  )
}