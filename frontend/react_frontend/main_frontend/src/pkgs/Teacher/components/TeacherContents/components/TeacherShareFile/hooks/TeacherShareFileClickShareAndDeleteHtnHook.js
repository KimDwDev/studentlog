import { useCallback } from "react"
import { TeacherShareFileDeleteAndShareFetch } from "../functions"

export const useTeacherShareFileClickShareAndDeleteBtnHook = ( computerNumber, setComputerNumber, setChangeForm, setCurrentNumber ) => {
  const clickShareAndDeleteBtn = useCallback( async (event) => {
    const materialDiv = event.target.closest(".fileshare")
    const materialId = materialDiv.getAttribute("data-materialid")
    const data = {
      material_id : materialId
    }
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    if (event.target.className === "b shareBtn") {
      const url = `${go_backend_url}/auth/material/change`
      const materialType = event.target.getAttribute("data-materialtype")
      data["material_type"] = materialType
      const response = await TeacherShareFileDeleteAndShareFetch(url, data, computerNumber, setComputerNumber)
      if (response) {
        alert(response["message"])
        setChangeForm((prev) => !prev)
        setCurrentNumber(1)
      }
    } else if (event.target.className === "b deleteBtn") {
      const url = `${go_backend_url}/auth/material/delete`
      const response = await TeacherShareFileDeleteAndShareFetch(url, data, computerNumber, setComputerNumber)
      if (response) {
        alert(response["message"])
        setChangeForm((prev) => !prev)
        setCurrentNumber(1)
      }
    }

  }, [  computerNumber, setComputerNumber, setChangeForm, setCurrentNumber ])

  return { clickShareAndDeleteBtn }
}