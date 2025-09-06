import { useTeacherNoticeGetNoticeListHook, useTeacherNoticeSetNumberListHook, useTeacherNoticeClickNumberHook, useTeacherNoticeClickShareAndDeleteBtnHook, useTeacherNoticeClickShareBtnBlockHook } from "../hooks"

// 이미지
import clipboard from "../assets/img/Clipboard.png"
import moreBert from "../assets/img/more_vert.svg"

export const TeacherNoticeList = ({ classId, computerNumber, setComputerNumber, changeForm, setChangeForm }) => {

  const { setCurrentNumber, noticeList, numberList, setNumberList, totalNumber } = useTeacherNoticeGetNoticeListHook(computerNumber, setComputerNumber, classId, changeForm)
  useTeacherNoticeSetNumberListHook(totalNumber, setNumberList)
  const { clickNumberList } = useTeacherNoticeClickNumberHook(setCurrentNumber)
  const { clickNoticeShareAndDeleteBtn } = useTeacherNoticeClickShareAndDeleteBtnHook(computerNumber, setComputerNumber, setChangeForm)
  const { clickNoticeShareBtn } = useTeacherNoticeClickShareBtnBlockHook()

  return (
    <div className="write-right">
      <div className="fileshare-container">

      {/* 데이터 리스트가 나오는 장소 */}
      { noticeList && noticeList.length > 0 &&
        noticeList.map((notice, idx) => {
          return (
            <div id = "noticeDiv" key = {idx} data-noticeid = {notice["notice_id"]} data-noticenumber = {notice["notice_number"]} >

              {/* 제목과 토픽이 나오는 예시 */}
              <div className="fileshare">
                <div className="fileshare-detail">
                  <img className="clipboard-icon" alt="" src={ clipboard } />
                    
                  <div className="fileshare-tb">
                    <b className="subjectlist-goback">{notice["notice_title"]}</b>
                    <div className="div">{notice["notice_comment"]}</div>
                  </div>
                </div>
                <img className="more-vert-icon1" alt="" src={ moreBert } onClick={clickNoticeShareBtn} style = {{ cursor:"pointer" }} />
      
                {/* 옵션 창 */}
                <div className="fileshare-options" style={ { display : "none" }} >
                  <div className="fileshare-option">
                    <div className="noticeModifyBtn" onClick = {clickNoticeShareAndDeleteBtn}>수정</div>
                  </div>
                  <div className="fileshare-option-line"></div>
                  <div className="fileshare-option">
                    <div className = "noticeDeleteBtn" onClick = {clickNoticeShareAndDeleteBtn}>삭제</div>
                  </div>
                </div>
              </div>
            </div>
            )
          })
        }

        {/* 갯수 */}
        <div className="parent">
          {
            numberList.map((nums, idx) => {
              return (
                <b className = "b numberPick" key = {idx} data-number = {nums} onClick = {clickNumberList}>{nums}</b>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}