import { useTeacherMainHeaderGoUrlBtnHook } from "../hooks"

import clearAll from "../assets/img/clear_all.svg"
import noteAdd from "../assets/img/note_add.svg"

export const TeacherMainHeader = () => {
  const { clickGoTeacherMainHeaderBtnHook } = useTeacherMainHeaderGoUrlBtnHook()

  return (
    <>
      <div className="subjectmanage-main-top-top-nam">
        <img className="home-icon" alt="" src={ clearAll } />
        
        <div className="subjectmanage-nav-menu-title">
          <b id ="teacherMainHeaderClassListBtn" className="c" >수업 관리</b>
        </div>
      </div>
      <div className="subjectmanage-main-top-top-rig">
        <img className="note-add-icon1" alt="" src={ noteAdd } />
        
        <b id ="teacherMainHeaderMakeClassBtn" className="c classheaderbtn" onClick = {clickGoTeacherMainHeaderBtnHook}>수업 만들기</b>
      </div>
    </>
  )
}