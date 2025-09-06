import { useTeacherShareFileChangeInputBoxHook, useTeacherShareFileFormHook, useTeacherShareFileGetChapterAndTopicListHook, useTeacherShareFileSaveFileHook } from "../hooks"

export const TeacherShareFileForm = ({ classId, computerNumber, setComputerNumber, setChangeForm }) => {
  const { chapterList, topicList, setTopicList } = useTeacherShareFileGetChapterAndTopicListHook(classId, computerNumber, setComputerNumber)
  const { pickChapterDatas } = useTeacherShareFileChangeInputBoxHook(chapterList, setTopicList)
  const { register, handleSubmit, errors, onSubmit, setError ,setValue } = useTeacherShareFileFormHook(classId, computerNumber, setComputerNumber, setChangeForm)
  const { fileType, changeFileData } = useTeacherShareFileSaveFileHook(setError, setValue)
  return (
    <div className="write-left">
      <form className="write-left-flex" onSubmit = {handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="write-left-title-container">
          <b>제목</b>
            <input style={{backgroundColor:"#fff"}}
              {...register("material_title")}
              type = "text"
            />
        </div>
        <div className="write-left-title-container1">
          <b>챕터선택</b>
            <select id="pickChapter" onChange = {pickChapterDatas}  defaultValue = {0}>
              <option value = {0}>챕터을 선택하세요</option>
              {
                chapterList && chapterList.length > 0 &&
                chapterList.map((chapter, idx) => {
                  return (
                    <option key = {idx} value = {chapter["chapter_number"]}>{ chapter["chapter_name"] }</option>
                  )
                })
              }
            </select>
        </div>
        <div className="write-left-title-container1">
          <b>토픽선택</b>
            <select {...register("topic_data")}  >
              <option value = {""}>토픽을 선택하세요</option>
              {
                topicList && topicList.length > 0 &&
                topicList.map((topic, idx) => {
                  return (
                    <option key = {idx} data-topicname = {topic["topic_name"]}  data-topicnumber={topic["topic-number"]} value = {`${topic["content_id"]}/${topic["topic_name"]}`} >{topic["topic_name"]}</option>
                  )
                })
              }
            </select>
        </div>
        <div className="write-left-title-container">
            <b>외부파일공유</b>
            <div className="fileupload-container">
                <div className="fileupload-title-container">
                    <div className="fileupload-title">
                      {
                        fileType && fileType["file_name"] && fileType["file_size"] ?
                        <>
                          <b className="xlsx">{fileType["file_name"]}</b>
                          <b className="b">{fileType["file_size"]}</b>
                        </> : <></>
                      }
                    </div>
                </div>
                <input
                  id = "materialFile"
                  type = "file"
                  onChange={changeFileData}
                  hidden style={{display:"none"}}
                />
                <label htmlFor = "materialFile">
                  <div className="fileupload-btn">
                      <b  style = {{cursor:"pointer", textAlign:"center"}}>파일 공유</b>
                  </div>
                </label>
            </div>
        </div>
        {
          errors.material_title?.message ? <p>{errors.material_title.message}</p> :
          errors.topic_data?.message ? <p>{errors.topic_data.message}</p> : <></>
        }
        <div style={{display:"flex", justifyContent:"flex-end"}}>
          <button className="fileshare-btn" type="submit">
              <b className="b">
                  등록하기
              </b>
          </button>
        </div>
      </form>
    </div>
  )
}