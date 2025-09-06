
// 이미지
import { TeacherClassroomHeader } from "../../TeacherClassroom/components"
import { TeacherContentsHeader } from "./TeacherContentsHeader"
import { TeacherMainHeader } from "./TeacherMainHeader"
import { TeacherMakeClassroomHeader } from "./TeacherMakeClassroomHeader"

export const TeacherHeaderMid = ({urlName, classroomNumber, computerNumber, setComputerNumber}) => {
  
  return (
    <div className="subjectmanage-main-top">
      <div className="subjectmanage-main-top-top">
        {
          urlName === "main" ? <TeacherMainHeader /> : urlName === "make" ? <TeacherMakeClassroomHeader/> : urlName === "contents" ? <TeacherContentsHeader computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} /> : <></>
        }
      </div>
      {
          urlName === "main" && <TeacherClassroomHeader classroomNumber={classroomNumber} />
      }
    </div>
  )
}