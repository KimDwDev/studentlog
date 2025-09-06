import { useState, useCallback } from "react"

export const useProfileHeaderCheckUploadFileHook = (setValue) => {
  const [ fileName, setFileName ] = useState("")
  const uploadFile = useCallback((event) => {
    if (event.target.id === "fileInput") {
      try {
        const fileDatas = event.target.files[0]

        // 파일 타입을 파악하는 함수
        const fileDataName = fileDatas["name"]
        const fileDataList = String(fileDataName).split(".")
        const userType = fileDataList[fileDataList.length - 1]
        const fileType = process.env.REACT_APP_FILE_TYPE_LISTS.split(",")
        let isAllowed = false
  
        for (let type of Array.from(fileType)) {
          if ( userType === type ) {
            isAllowed = true
            break
          }
        }
        
        if (!isAllowed) {
          alert("오직 jpg, jpeg, png, webp 만 사용가능합니다.")
          throw new Error("파일 타입에 오류가 발생")
        } 

        // 데이터 크기를 파악하는 함수
        const data_size = fileDatas.size 
        const max_size = 10 * 1024 * 1024
        let isSizeAllowed = false
        if ( data_size <= max_size) {
          isSizeAllowed = true
        }

        if (!isSizeAllowed) {
          alert("최대 크기를 넘겼습니다.")
          throw new Error("사이즈는 최대 10MB만 올릴수 있습니다")
        }

  
        setFileName(fileDatas["name"])
        setValue("img", fileDatas)
      } catch (err) {
        throw err
      }
    }

  }, [ setValue ])

  return { uploadFile ,fileName }
}