import { useTeacherNoticeFormHook, useTeacherNoticeSetDataTextHook } from "../hooks"

export const TeacherNoticeForm = ({ classId, computerNumber, setComputerNumber, setChangeForm }) => {
  const { register, handleSubmit, errors, onSubmit ,dataList, dataValue ,uploadFileList  } = useTeacherNoticeFormHook(classId, computerNumber, setComputerNumber, setChangeForm)
  const { dataText } = useTeacherNoticeSetDataTextHook(dataList)

  return (
    <div className="noti-container">
      <form onSubmit = {handleSubmit(onSubmit)} encType = "multipart/form-data">
        <div className="noti-title-container">
          <b>제목</b>
            <input
              {...register("notice_title")}
              type = "text"
            />
        </div>
        {/* 내용 입력 */}
        <div className="noti-body-container">
          <b>내용</b>
            {/* <img className="image-74-icon" alt="" src="./Asset/IMG/image 74.png" />
            <img className="noti-body-child" alt="" src="Rectangle 57.svg" /> */}
            <textarea
              {...register("notice_comment")}
            />
        </div>
        {/* 파일 등록 */}
        <input
          multiple
          id = "noticeDatas"
          type="file"
          onChange = {uploadFileList}
          hidden style={{display:"none"}}
        />
        <div className = "noticeDataInputLabelBox">
          <div className = "noticeDataFileNameBox">
            <div className = "noticeDataFileNameBoxText">{dataText}</div>
            <div className = "noticeDataFileNameBoxDataValue">{dataValue}</div>
          </div>
          <label htmlFor = "noticeDatas" className = "noticeDataLabel">
            파일 등록
          </label>
        </div>
        {
          errors.notice_title?.message ? <p className="notice-error">{ errors.notice_title.message }</p> :
          errors.notice_comment?.message ? <p className="notice-error">{errors.notice_comment.message}</p> :
          <></>
        }
        {/* 등록 버튼*/}
            <div style={{display:"flex", justifyContent:"flex-end"}}><button className="notice-btn" type = "submit">등록하기</button></div>
      </form>
    </div>
  )
}