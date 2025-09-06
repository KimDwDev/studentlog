import { useEffect, useState } from "react"


export const useLoadComputerNumberHook = () => {

  const [ computerNumber, setComputerNumber ] = useState("")

  useEffect(() => {
    
    const systemComputerNumber = localStorage.getItem("bnvs_computer_number")

    setComputerNumber(systemComputerNumber)

  }, [])

  return { computerNumber, setComputerNumber }

}