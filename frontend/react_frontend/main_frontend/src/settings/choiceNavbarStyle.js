import { useEffect, useState } from "react"

export const useChoiceNavbarStyleHook = () => {
  const [ navbarStyle, setNavbarStyle ] = useState("main")

  useEffect(() => {
    const web_url = window.location.href
    const web_url_list = web_url.split("/")
    
    if (web_url_list[3] === "signup") {
      setNavbarStyle("signup")
    } else if (web_url_list[3] === "teacher") {
      setNavbarStyle("none")
    } else {
      setNavbarStyle('main')
    }

  }, [  ])

  return { navbarStyle }

}