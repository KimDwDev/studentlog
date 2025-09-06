import { useTeacherCurriculumGetDataHook } from "../hooks"

export const TeacherCurriculumForm = ({ category, subject_name }) => {
  const { curriculumList } = useTeacherCurriculumGetDataHook(category, subject_name)
  return (
    <>
      {
        curriculumList && Array.from(curriculumList).length > 0 && 
        Array.from(curriculumList).map(( curriculum, idx ) => {
          return (
            <div className = "curriculum-chapter" key = {idx}>

              {/* 챕터 이름 */}
              <div className="curriculum-chapter-title">
                <b className="aiai">챕터 {idx+1} : { curriculum["chapter"] }</b>
              </div>

              {/* 토픽들 */}
              <div className="curriculum-topics">
                {
                  curriculum["topics"] && Array.from(curriculum["topics"]).length > 0 && 
                  Array.from(curriculum["topics"]).map((topic, idx) => {
                    return (
                      <div className = "curriculum-topic" key = {idx}>
                        <b className="aiai" data-topicnumber = {topic["topic_number"]}>토픽{topic["topic_number"]} : { topic["topic"] }</b>
                      </div>
                    )
                  })
                }
              </div>
            </div>
          )
        })
      }
    </>
  )
}