import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { ProfileTeacherModifyPasswordFetch } from "../functions"

export const useProfileTeacherModifyPasswordHook = (computerNumber, setComputerNumber) => {
  const schema = yup.object({
    origin_password : yup.string().min(4, "기존 비밀번호는 최소 4글자 입니다.").max(16, "기존 비밀번호는 최대 16글자 입니다.").required("기존 비밀번호는 필수로 입력해야 하는 사항입니다."),
    new_password : yup.string().min(4, "새로운 비밀번호는 최소 4글자 입니다.").max(16, "새로운 비밀번호는 최대 16글자 입니다.").required("새로운 비밀번호는 필수 입력해야 합니다."),
    new_confirm_password : yup.string().oneOf([ yup.ref("new_password") ] ,"비밀번호가 서로 다릅니다."),
  })
  
  const { register, handleSubmit, formState : {errors}, setError } = useForm({
    resolver : yupResolver(schema)
  })

  const onSubmit = async (data) => {
    try {
      if (data["new_password"] === data["origin_password"]) {
        setError("origin_password", {
          type : "manual",
          message : "기존 비밀번호와 새로운 비밀번호가 같습니다."
        })
        throw new Error("기존 비밀번호와 새로운 비밀번호가 같음")
      }

    } catch (err) {
      throw err
    }

    delete data["new_confirm_password"]
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/profile/modify/password`
    if (computerNumber) {
      const response = await ProfileTeacherModifyPasswordFetch(url, data ,computerNumber, setComputerNumber, setError)
      alert(response["message"])
      window.location.reload()
    }
  }

  return { register, handleSubmit, errors, onSubmit }
}