import { useTeacherMakeClassroomFormHook, useTeacherMakeClassroomSelectCategoryAndSubjectNameHook } from "../hooks"

export const TeacherMakeClassroomForm = ({ computerNumber, setComputerNumber }) => {
  const { register, handleSubmit, errors, onSubmit } = useTeacherMakeClassroomFormHook(computerNumber, setComputerNumber)
  const { categoryDatas, subjectName, clickCategoryBtn } = useTeacherMakeClassroomSelectCategoryAndSubjectNameHook()

  return (
    <form onSubmit = {handleSubmit(onSubmit)}>
      <div className="subjectgen-inputs">

        {/* 수업의 이름을 정하는 인풋박스 */}
        <div className="subjectgen-titleinput">
          <div className="subjectgen-title">
            <b className="d">수업 이름</b>
          </div>
          {/* <div className="subjectgen-input"> */}
            <input 
              className = "d"
              { ...register("class_name") }
              type = "text"
            />
          {/* </div> */}
          <div className = "subjectGenErrorBox">
            {
              errors.class_name?.message && <p className="subjectgen-error">{ errors.class_name.message }</p>
            }
          </div>
        </div>

        {/* 수업의 요약을 적는 인풋박스 */}
        <div className="subjectgen-titleinput1">
          <div className="subjectgen-title">
            <b className="d">수업 요약</b>
          </div>
          {/* <div className="subjectgen-input1"> */}
            <textarea 
              {...register("class_introduce")}
            />
          {/* </div> */}
          <div className = "subjectGenErrorBox">
            {
              errors.class_introduce?.message && <p className="subjectgen-error">{errors.class_introduce.message}</p>
            }
          </div>
        </div>

        {/* 카테고리를 정하는 인풋 박스 */}
        <div className="subjectgen-titleinput2">
          <div className="subjectgen-title2">
            <b className="d">카테고리</b>
          </div>
          {/* <div className="subjectgen-input2"> */}
            <select className = "subjectGetnCategorySelect" {...register("category")} defaultValue = "" onChange = {clickCategoryBtn}>
              <option className = "subjectGetnCategoryOption" disabled value = "">카테고리 선택</option>
              {
                categoryDatas && categoryDatas.length > 0 && categoryDatas.map((categoryData,idx )=> {
                  return (
                    <option className = "subjectGetnCategoryOption" key = {idx} value = {categoryData["category_id"]} data-idx={idx}>
                      {
                        categoryData["category"]
                      }
                    </option>
                  )
                })
              }
            </select>
          {/* </div> */}
          <div className = "subjectGenErrorBox">
            {
              errors.category?.message && <p className="subjectgen-error">{errors.category.message}</p>
            }
          </div>
        </div>

        {/* 콘텐츠를 정하는 인풋 박스  */}
        <div className="subjectgen-titleinput3">
          <div className="subjectgen-title2">
            <b className="d">콘텐츠</b>
          </div>
          {/* <div className="subjectgen-input2"> */}
            <select {...register("subject_name")} defaultValue = "">
              <option value = "" disabled>과목 선택</option>
              {
                subjectName && subjectName.length > 0 ? subjectName.map((sn, idx) => {
                  return (
                    <option key = {idx} value = {sn} >
                      {sn}
                    </option>
                  )
                }) : <></>
              }
            </select>
          {/* </div> */}
          <div className = "subjectGenErrorBox">
            {
              errors.subject_name?.message && <p className="subjectgen-error">{ errors.subject_name.message }</p>
            }
          </div>
        </div>

        {/* 학년  */}
        <div className="subjectgen-titleinput3">
          <div className="subjectgen-title2">
            <b className="d">학년</b>
          </div>
          {/* <div className="subjectgen-input2"> */}
            <select {...register("grade")}  defaultValue = {0}>
              <option value = {0} disabled>학년 선택</option>
              {
                Array.from([1,2,3]).map((grade) => {
                  return (
                    <option key = {grade-1} value = {grade}>{grade}</option>
                  )
                })
              }
            </select>
          {/* </div> */}
          <div className = "subjectGenErrorBox">
            {
              errors.grade?.message && <p className="subjectgen-error">{errors.grade.message}</p>
            }
          </div>  
        </div>

        {/* 반  */}
        <div className="subjectgen-titleinput3">
          <div className="subjectgen-title2">
            <b className="d">반</b>
          </div>
          {/* <div className="subjectgen-input2"> */}
            <input 
              {...register("class_number")}
              type = "number"
            />
          {/* </div> */}
          <div className = "subjectGenErrorBox">
            {
              errors.class_number?.message && <p className="subjectgen-error">{errors.class_number.message}</p>
            }
          </div> 
        </div>

        {/* 학생수을 적는 인풋박스 */}
        <div className="subjectgen-titleinput1">
          <div className="subjectgen-title">
            <b className="d">학생수</b>
          </div>
          {/* <div className="subjectgen-input1"> */}
            <input 
              {...register("student_numbers")}
              type = "number"
            />
          {/* </div> */}
          <div className = "subjectGenErrorBox">
            {
              errors.student_numbers?.message && <p className="subjectgen-error">{errors.student_numbers.message}</p>
            }
          </div>
        </div>

      </div>

      {/* 수업 생성 버튼 */}
      {/* <div className="subjectgen-btn"> */}
        <div className="forsubjectgen-btn">
          <button className = "subjectgen-btn" type="submit">
              수업 생성
          </button>
        </div>
      {/* </div> */}
    </form>
  )
}