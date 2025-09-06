import noteAdd from "../assets/img/note_add.svg"

export const TeacherMakeClassroomHeader = () => {

  return (
    <>
      <div className="subjectmanage-main-top-top-nam">
        <img className="note-add-icon1" alt="" src={ noteAdd } />
        
        <b id ="teacherMainHeaderMakeClassBtn" className="c">수업 만들기</b>
      </div>
      <div className="subjectmanage-main-top-top-rig">
      </div>
    </>
  )
}