import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { TeacherShareFileSendFileDataFetch } from "../functions"

export const useTeacherShareFileFormHook = ( classId, computerNumber, setComputerNumber, setChangeForm ) => {
  const schema = yup.object({
    material_title : yup.string().max(80, "제목은 최대 80글자 입니다.").required("제목은 필수로 입력해야 하는 사항입니다."),
    topic_data : yup.string().required("토픽을 선택해 주세요."),
  })
  const { register, handleSubmit, formState:{errors}, setError, setValue } = useForm({
    resolver : yupResolver(schema)
  })

  const onSubmit = async (data) => {
    // 클래스 아이디 추가 
    data["class_id"] = classId

    // 토픽 분리 
    const topicDataList = String(data["topic_data"]).split("/")
    data["content_id"] = topicDataList[0]
    data["topic_name"] = topicDataList[1]

    delete data["topic_data"]

    // 파일이 존재하는지 확인
    try {
      if (data["file"] === undefined) {
        setError("topic_data",{
          type : "manual",
          message : "파일을 선택해주세요"
        })
        throw new Error("파일이 존재하지 않습니다")
      }
     
    } catch(err) {
      throw err
    }
  
    // 폼데이터의 넣기 
    const formData = new FormData()

    const dataKey = Object.keys(data)

    dataKey.forEach((key) => {
      formData.append(key, data[key])
    })

    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/material/create`

    const response = await TeacherShareFileSendFileDataFetch(url, formData, computerNumber, setComputerNumber)
    if (response) {
      alert(response["message"])
      setChangeForm((prev) => !prev)
    }

  }

  return { register, handleSubmit, errors, onSubmit, setError ,setValue }
}