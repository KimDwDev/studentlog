import { useEffect, useState } from "react"
import { TeacherNavbarGetProfileImgFetch } from "../functions"

export const useTeacherNavbarGetProfileImgHook = (computerNumber) => {
  const [ userProfileImg, setUserProfileImg ] = useState(null)

  const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL

  useEffect(() => {

    const getProfileImg = async (url, computerNumber) => {
      const getProfileFunc = await TeacherNavbarGetProfileImgFetch(url, computerNumber)

      if (getProfileFunc && getProfileFunc["picture_base64"] && getProfileFunc["picture_type"]) {
        setUserProfileImg(`data:image/${getProfileFunc["picture_type"]};base64,${getProfileFunc["picture_base64"]}`)
      }
    }

    const url = `${go_backend_url}/auth/getprofile`

    if (computerNumber) {
      getProfileImg(url, computerNumber)
    }

  }, [ go_backend_url, computerNumber ])

  return { userProfileImg }
}