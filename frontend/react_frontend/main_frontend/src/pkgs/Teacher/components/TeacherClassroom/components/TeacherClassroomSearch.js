import { useTeacherClassroomSearchClassHook } from "../hooks"

export const TeacherClassroomSearch = ({ setContentsList, computerNumber, setComputerNumber }) => { 
  const { clickSearchBtn } = useTeacherClassroomSearchClassHook(setContentsList, computerNumber, setComputerNumber)

  return (
    <div className="subjectmanage-search">
      <div className="subjectmanage-search-search">
        {/* 데이터 입력 */}
 
          <input 
            id = "teacherClassroomSearchInputValue"
            className="subjectmanage-search-intput-child"
          />
   
        {/* 클릭 */}
        {/* <div className="subjectmanage-search-btn"> */}
          <button id ="teacherClassroomSearchBtn" className="subjectmanage-search-btn" onClick = {clickSearchBtn}>검색</button>
        {/* </div> */}
      </div>
    </div>
  )
}