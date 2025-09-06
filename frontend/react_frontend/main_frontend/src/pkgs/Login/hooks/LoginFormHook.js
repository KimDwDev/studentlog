import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { LoginFormFetch } from "../functions"
import { useContext } from "react"
import { MainContext } from "../../../App"
import { useNavigate } from "react-router-dom"

export const useLoginFormHook = (userType) => {
  const { setComputerNumber, setUserType } = useContext(MainContext)
  const navigate = useNavigate()

  const schema = yup.object({
    email : yup.string().email("이메일 형식을 지켜주세요").required("이메일은 필수로 작성해야 합니다."),
    password : yup.string().min(4, "비밀번호는 최소 4글자 입니다.").max(16, "비밀번호는 최대 16글자 입니다.").required("비밀번호는 필수로 작성해야 합니다."),
  })

  const { register, handleSubmit, formState : {errors}, setError } = useForm({
    resolver : yupResolver(schema)
  })

  const onSubmit = async (data) => {
    data["user_type"] = userType

    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/user/login`

    const response = await LoginFormFetch(url, data, setError)

    if (response) {
      alert(response["message"])
      setComputerNumber(response["computer_number"])
      localStorage.setItem("bnvs_computer_number", response["computer_number"])
      localStorage.setItem("bnvs_user_type", data["user_type"])
      setUserType(data["user_type"])
      navigate("/")
    }
  }

  return { register, handleSubmit, errors, onSubmit }
}