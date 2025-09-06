import { useForm } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { TeacherStartStudyDownloadFileFetch } from "../functions"

export const useTeacherStartStudyFormHook = () => {
  const schema = yup.object({
    content_id : yup.string().required("토픽을 선택해주세요")
  })
  const { register,handleSubmit, formState:{errors} } = useForm({
    resolver : yupResolver(schema)
  })

  const onSubmit = async (data) => {
    const node_backend_url = process.env.REACT_APP_NODE_BACKEND_URL
    const url = `${node_backend_url}/content/start/study`
    const response = await TeacherStartStudyDownloadFileFetch(url, data)
    if (response) {
      console.log(response)
    }
  }
  
  return { register, handleSubmit, errors, onSubmit }
}