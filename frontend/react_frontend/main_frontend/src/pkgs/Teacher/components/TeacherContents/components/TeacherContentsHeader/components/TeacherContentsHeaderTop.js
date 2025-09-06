

export const TeacherContentsHeaderTop = ({category, subject_name}) => {
  return (
    <div className="tutorspace-curriculum-stage">
      <div className="tutorspace-curriculum-stage-su">
        <b className="aiai">{ category }</b>
      </div>
      <div className="wrapper">
        <b className="subjectlist-goback">&gt;</b>
      </div>
      <div className="tutorspace-curriculum-stage-su">
        <b className="aiai">{ subject_name }</b>
      </div>
    </div>
  )
}