
import { useTeacherClassroomClickActionBtnHook, useTeacherClassroomCountTeacherClassHook, useTeacherClassroomGetEmailAndTeacherNameHook, useTeacherClassroomGoPrivateContentsHook } from "../hooks"

import moreVert from "../assets/img/more_vert.svg"

export const TeacherClassroomList = ({contentsList, computerNumber, setComputerNumber, setContentsList, setClassroomNumber }) => {
  const { email, teacherName } = useTeacherClassroomGetEmailAndTeacherNameHook(computerNumber, setComputerNumber)
  const { clickOptionBtn, clickDeleteBtn, clickDeleteCheckBtn  } = useTeacherClassroomClickActionBtnHook(computerNumber, setComputerNumber, setContentsList)
  const { clickGoContentsClassroomPage } = useTeacherClassroomGoPrivateContentsHook()
  useTeacherClassroomCountTeacherClassHook(contentsList, setClassroomNumber)

  return (
    <>
      {
        contentsList && Array.from(contentsList).length > 0 && 
        Array.from(contentsList).map(( contents, idx ) => {

          return (
            <div key = {idx} className="subjectmanage-contentlist-row" data-classid = {contents["class_id"]} data-classnumber = {idx}>
              {/* 번호 */}
              <div className="subjectmanage-contentlist-row-">
                <b className="c9">{idx+1}</b>
              </div>

              {/* 제목과 내용 사람 */}
              <div className="subjectmanage-contentlist-titl">
                <div className="subjectmanage-contentlist-row-1">
                  <div className="subjectmanage-contentlist-row-2">
                    <b className="c9 subjectmanageClassName" onClick = {clickGoContentsClassroomPage}>{ contents["class_name"] }</b>
                    <div className="subjectmanage-contentlist-row-4">{ contents["class_introduce"] }</div>
                  </div>
                  <div className="subjectmanage-contentlist-row-5">
                    <div className="c9">담당 : { teacherName }</div>
                    <div className="c9">메일 : { email }</div>
                  </div>
                </div>
              </div>

              {/* 카테고리 */}
              <div className="subjectmanage-contentlist-row-8">
                  <b className="c">{ contents["category"] }</b>
              </div>

              {/* 챕터와 토픽 수 */}
              <div className="subjectmanage-contentlist-row-9">
                <div className="frame-parent">
                  <div className="frame-group">
                    <div className="subjectmanage-nav-menu-title">
                      <b className="c">챕터 : </b>
                    </div>
                    <div className="container">
                      <b className="c9">{ contents["chapter_number"] }</b>
                    </div>
                  </div>
                  <div className="frame-group">
                    <div className="subjectmanage-nav-menu-title">
                      <b className="c">토픽 : </b>
                    </div>
                    <div className="container">
                      <b className="c9">{ contents["topic_number"] }</b>
                    </div>
                  </div>
                </div>
              </div>

              {/* 학생 수 */}
              <div className="subjectmanage-contentlist-row-9">
                  <b className="c">{ contents["student_number"] }</b>
              </div>

              {/* 옵션 */}
              <div className="subjectmanage-contentlist-row-9">
                <img className="school-icon schoolIconImg" alt="" src={ moreVert } onClick = {clickOptionBtn}  />
                <div className = "schoolOptionBox" hidden>
                  <div className = "schoolOptionDeleteBox" onClick = {clickDeleteBtn}>삭제</div>
                </div>
                <div className="schoolOptionDeleteCheckBox" hidden>
                  <div className = "schoolOptionDeleteCheckBoxText" hidden>정말 삭제하시겠습니까?</div>
                    <div className = "schoolOptionDeleteCheckBoxBtns">
                      <button className = "schoolOptionDeleteCheckBoxYes" onClick = {clickDeleteCheckBtn}>예</button>
                      <button className = "schoolOptionDeleteCheckBoxNo" onClick = {clickDeleteCheckBtn}>아니요</button>
                    </div>
                </div>
              </div>
            </div>
          )
        })
      }
    </>
  )
}