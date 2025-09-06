import { useState, useEffect } from "react"
import { ProfileHeaderGetProfileImgFetch } from "../functions"

export const useProfileHeaderGetProfileImgHook = ( computerNumber, setComputerNumber ) => {
  const [ profileImg, setProfileImg ] = useState("")
  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/getprofile`
    const getProfileImg = async ( url, computerNumber, setComputerNumber ) => {
      const response = await ProfileHeaderGetProfileImgFetch(url, computerNumber, setComputerNumber)
      if (response) {
        setProfileImg(`data:image/${response["picture_type"]};base64,${response["picture_base64"]}`)
      }
    }

    if (computerNumber) {
      getProfileImg(url, computerNumber, setComputerNumber)
    }

  }, [ computerNumber, setComputerNumber ])

  return { profileImg }
}