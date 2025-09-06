

export const TeacherClassroomHeader = ({ classroomNumber }) => {

  return (
    <div className="subjectmanage-main-top-bottom">
      <div className="subjectmanage-main-top-bottom-">
        <b className="c">수업 수 : </b>
        <div className="subjectmanage-main-top-bottom-1">
          <b className="c9">{ classroomNumber }</b>
        </div>
      </div>
    </div>
  )
}