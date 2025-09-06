import { useEffect, useState } from "react"
import { TeacherShareFileGetMaterialDataListFetch } from "../functions"

export const useTeacherShareGetFileListHook =  (classId, computerNumber, setComputerNumber, changeForm) => {
  const [ materialList, setMaterialList ] = useState([])
  const [ currentNumber, setCurrentNumber ] = useState(1)
  const [ numberList, setNumberList ] = useState([])
  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const url = `${go_backend_url}/auth/material/get`
    const getTeacherShareDatas = async ( url, datas, computerNumber, setComputerNumber ) => {
      const response = await TeacherShareFileGetMaterialDataListFetch(url, datas, computerNumber, setComputerNumber)
      if (response) {
        const materialData = response["material_datas"]
        const allowData = []
        const notAllowData = []

        Array.from(materialData).forEach(( materia ) => {
          if (materia["status"] === "비공유") {
            allowData.push(materia)
          } else {
            notAllowData.push(materia)
          }
        })

        const materialDataList = [ ...allowData, ...notAllowData ]
        setMaterialList(materialDataList)

        const finalNumber = response["material_list_length"]
        const numbers = parseInt(finalNumber)
        let patient = Math.floor( numbers / 5 )
        const avg = numbers % 5
        if (avg > 0) {
          patient += 1
        }

        const numberS = []
        for (let idx = 0; idx < patient; idx ++) {
          numberS.push(idx + 1)
        }

        setNumberList(numberS)
      }
    }

    if (classId && computerNumber && currentNumber) {
      const data = {
        "class_id" : classId,
        "material_number" : currentNumber
      }
      getTeacherShareDatas(url, data, computerNumber, setComputerNumber)
    }

  },[ classId, computerNumber, setComputerNumber, currentNumber, changeForm ])

  return { materialList, currentNumber, setCurrentNumber, numberList }
}