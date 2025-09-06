import "./assets/css/SignUpTerm.css"

import { SignUpTermHeader, SignUpTermBody, SignUpTermFooter } from "./components"

import { useState } from "react"
import { useSignUpTermGetUserTypeHook } from "./hooks"

export const SignUpTerm = () => {
  
  const [ termDic, setTermDic ] = useState({
    user_term_agree1 : false,
    user_term_agree2 : false,
    user_term_agree3 : false,
  })

  const { userType } = useSignUpTermGetUserTypeHook()

  return (
    <div className = "signup2-terms">
    	<div className="signup2-terms-body">
        <div className="signup2-terms-body-top">

          <SignUpTermHeader setTermDic = {setTermDic} />

          
          <SignUpTermBody setTermDic = {setTermDic} />
        
        </div>

        <SignUpTermFooter termDic = {termDic} userType = {userType} />
      </div>
    </div>
  )
}