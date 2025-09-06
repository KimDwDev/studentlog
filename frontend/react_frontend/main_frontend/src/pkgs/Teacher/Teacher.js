import { useState } from "react"
import "./assets/css/Teacher.css"

import { TeacherHeader, TeacherMid, TeacherNavbar, TeacherClassroom, TeacherMakeClassroom, TeacherContents } from "./components"
import { useTeacherGetUrlHook } from "./hooks"

export const Teacher = () => {
  const { urlName } = useTeacherGetUrlHook()
  const [ classroomNumber, setClassroomNumber ] = useState(0)

  return (
    <div className = "subjectmanage">

      <div className = "subjectmanage-frame">

        {/* 선생님 전용 네브바가 들어올 장소 */}
        <TeacherNavbar />

        {/* 중간다리 */}
        <TeacherMid />

        {/* 사실상 여기가 변하는 장소 */}
        <div className = "subjectmanage-main">

          {/* 선생님 페이지에 머리가 되는 장소 */}
          <TeacherHeader urlName = {urlName} classroomNumber = {classroomNumber} />

          {/* url에 따른 페이지 변환 장소 */}
          {
            urlName === "main" ? <TeacherClassroom setClassroomNumber = {setClassroomNumber} /> : urlName === "make" ? <TeacherMakeClassroom /> : urlName === "contents" ? <TeacherContents /> : <></>
          }

        </div>


      </div>

    </div>
  )
}