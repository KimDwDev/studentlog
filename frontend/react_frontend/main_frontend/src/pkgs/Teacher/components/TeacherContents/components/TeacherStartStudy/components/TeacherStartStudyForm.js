import { useTeacherStartStudyCheckChapterNameHook, useTeacherStartStudyFormHook, useTeacherStartStudyGetChapterAndTopicListHook } from "../hooks"

export const TeacherStartStudyForm = ({ classId, computerNumber, setComputerNumber }) => {
  const { chapterAndTopicList } = useTeacherStartStudyGetChapterAndTopicListHook(classId, computerNumber, setComputerNumber)
  const { topicList, clickChapterList } = useTeacherStartStudyCheckChapterNameHook(chapterAndTopicList)
  const { register, handleSubmit, errors, onSubmit } = useTeacherStartStudyFormHook()

  return (
    <form className="flex-row" onSubmit = {handleSubmit(onSubmit)}>
      <div className="write-left">
        {/* 챕터 리스트 */}
        <div className="write-left-title-container">
          {/* 챕터 선택 */}
          <b>챕터</b>
        
            <select className="chapterList" defaultValue={""} onChange={clickChapterList}>
              <option value = {""}>챕터를 선택하세요</option>
              {
                chapterAndTopicList && chapterAndTopicList.length > 0 &&
                chapterAndTopicList.map((chapter, idx) => {
                  return (
                    <option key = {idx} value = {chapter["chapter_number"]}>{chapter["chapter_name"]}</option>
                  )
                })
              }
            </select>
          
        </div>

          {/* 토픽 선택 */}
        <div className="write-left-title-container1">
          <b>토픽선택</b>
      
            <select className = "topicList" defaultValue = {""} {...register("content_id")}>
              <option value = {""}>토픽을 선택하세요</option>
              {
                topicList && topicList.length > 0 &&
                topicList.map((topic, idx) => {
                  return (
                    <option value={topic["content_id"]} key = {idx}>{topic["topic_name"]}</option>
                  )
                })
              }
            </select>
            {
              errors.content_id?.message && <p>{errors.content_id.message}</p>
            }
      
       </div>
      </div>

      {/* 버튼 */}
      <div className="write-right">
              <button type="submit">
                강의 자료 보러가기
              </button>
      </div>
    </form>
  )
}