import { useEffect, useState } from "react"

export const useUserTypeValue = () => {
  // 유저 타입 
  const [ userType, setUserType ] = useState(null)
  useEffect(() => {
    const types = localStorage.getItem("bnvs_user_type")

    if (types) {
      setUserType(types)
    } 
  }, [ ])

  return { userType, setUserType }
}