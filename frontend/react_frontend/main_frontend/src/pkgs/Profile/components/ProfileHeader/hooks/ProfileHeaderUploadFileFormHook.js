import { useForm } from "react-hook-form"
import { ProfileHeaderUploadProfileFetch } from "../functions"

export const useProfileHeaderUploadFileFormHook = (computerNumber, setComputerNumber) => {
  const { handleSubmit, setValue } = useForm()
  
  const onSubmit = async (data) => {
    if (data && data["img"]) {
      // 데이터 파싱
      const formData = new FormData()
      formData.append("img", data["img"])
        
      const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
      const url = `${go_backend_url}/auth/uploadprofile`
      if (computerNumber) {
        const response = await ProfileHeaderUploadProfileFetch( url, formData, computerNumber, setComputerNumber )
        alert( response["message"] )
        window.location.reload()
      }
    } else {
      alert("파일을 업로드 해주세요")
    }
  }

  return { handleSubmit, onSubmit, setValue }
}