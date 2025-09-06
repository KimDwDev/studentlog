import { useEffect, useState } from "react"
import { NavbarGetProfileFetch } from "../functions"

export const useNavbarGetProfileHook = ( computerNumber, setComputerNumber ) => {
  const [ profileImg, setProfileImg ] = useState("")

  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/getprofile`

    const getProfileImgeFunc  = async (url, computerNumber, setComputerNumber) => {
      const response = await NavbarGetProfileFetch(url, computerNumber, setComputerNumber)
      if (response && response["picture_base64"] && response["picture_type"] ) {
        setProfileImg(`data:image/${response["picture_type"]};base64,${response["picture_base64"]}`)
      }
    }

    if (computerNumber) {
      getProfileImgeFunc(url, computerNumber, setComputerNumber)
    }

  }, [ computerNumber, setComputerNumber ])

  return { profileImg }
}