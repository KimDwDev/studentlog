import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { TeacherMakeClassroomMakeFormFetch } from "../functions"
import { useNavigate } from "react-router-dom"

export const useTeacherMakeClassroomFormHook = (computerNumber, setComputerNumber) => {
  const schema = yup.object({
    class_name : yup.string().max(60, "수업 이름은 최대 60글자 입니다.").required("수업이름을 입력해 주세요."),
    class_introduce : yup.string().max(150, "수업 요약은 최대 150글자 입니다.").required("수업 요약을 작성해주세요."),
    category : yup.string().max(50,"카테고리는 최대 50글자 입니다").required("카테고리를 골라주세요"),
    subject_name : yup.string().max(50, "과목이름은 최대 50글자 입니다.").required("과목이름을 골라주세요"),
    grade : yup.number().transform(( value, originValue ) => { return  originValue ? value : null }).min(1, "학년은 최대 1학년 입니다.").max(3, "학년은 최대 3학년 입니다.").required("학년을 골라주세요"),
    class_number : yup.number().transform(( value,originValue ) => { return originValue ? value : null }).min(1, "반 번호는 최소 1입니다.").required("반번호를 입력해주세요"),
    student_numbers : yup.number().transform(( value, originValue ) => { return originValue ? value : null }).min(1,"학생은 최소1입니다.").required("학생 수를 입력해주세요."),
  })

  const { register, handleSubmit, formState : {errors}, setError } = useForm({
    resolver : yupResolver(schema),
  })

  const navigate = useNavigate()

  const onSubmit = async (data) => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/teacher/classroom/create`
    const response = await TeacherMakeClassroomMakeFormFetch(url, data, computerNumber, setComputerNumber, setError)
    if (response) {
      alert(response["message"])
      navigate("/teacher/main")
    }
  }

  return { register, handleSubmit, errors, onSubmit }
}