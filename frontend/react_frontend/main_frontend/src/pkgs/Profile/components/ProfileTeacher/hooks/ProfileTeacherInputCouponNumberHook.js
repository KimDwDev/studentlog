import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { ProfileTeacherCouponNumberFetch } from "../functions"

export const useProfileTeacherInputCouponNumberHook = (computerNumber, setComputerNumber, modalRef) => {
 
  const schema = yup.object({
    first_number : yup.number().transform((originValue, value) => { return parseInt(originValue) >= 0 ? parseInt(value, 10) : null }).min(0, "0 ~ 9까지의 숫자만 가능").max(9, "0 ~ 9까지의 숫자만 가능").required("모든 숫자를 입력하십시오"),
    second_number : yup.number().transform((originValue, value) => { return parseInt(originValue) >= 0  ? parseInt(value, 10) : null }).min(0, "0 ~ 9까지의 숫자만 가능").max(9, "0 ~ 9까지의 숫자만 가능").required("모든 숫자를 입력하십시오"),
    third_number : yup.number().transform((originValue, value) => { return parseInt(originValue) >= 0  ? parseInt(value, 10) : null }).min(0, "0 ~ 9까지의 숫자만 가능").max(9, "0 ~ 9까지의 숫자만 가능").required("모든 숫자를 입력하십시오"),
    forth_number : yup.number().transform((originValue, value) => { return parseInt(originValue) >= 0  ? parseInt(value, 10) : null }).min(0, "0 ~ 9까지의 숫자만 가능").max(9, "0 ~ 9까지의 숫자만 가능").required("모든 숫자를 입력하십시오")
  })

  const { register, handleSubmit, formState : {errors}, setError } = useForm({
    resolver : yupResolver(schema)
  })

  const onSubmit = async (data) => {
    const dataKeys = [ "first_number" , "second_number", "third_number", "forth_number" ]
    let coupon_code = ""
    Array.from(dataKeys).forEach((dataKey) => {
      coupon_code += data[dataKey]
    })
    const datas = {
      coupon_code
    }

    try {
      const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
      const url = `${go_backend_url}/auth/coupon/check`
      const response = await ProfileTeacherCouponNumberFetch(url, datas, computerNumber, setComputerNumber, setError)
      if (response) {
        alert(response["message"])
        modalRef.current.close()
      }

    } catch (err) {
      throw err
    }

  }

  return { register, handleSubmit, errors, onSubmit }
}