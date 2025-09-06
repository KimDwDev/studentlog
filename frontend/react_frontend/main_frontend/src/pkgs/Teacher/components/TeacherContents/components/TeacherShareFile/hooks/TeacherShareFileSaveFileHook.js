import { useCallback, useState } from "react"

export const useTeacherShareFileSaveFileHook = (setError, setValue) => {
  const [ fileType, setFileType ] = useState({
    "file_name" : "",
    "file_size" : 0
  })
  const changeFileData = useCallback((event) => {
    if (event.target.id === "materialFile") {
      const file = event.target.files[0]
      // 파일 이름 가져오기 
      const fileType = {}
      fileType["file_name"] = file.name

      // 파일 크기 검정 
      try {
        const file_size = file.size 
        if (file_size > 10 * 1024 * 1024) {
          setError("topic_data", {
            type : "manual",
            message : "파일의 크기는 최대 10mb입니다."
          })
          throw new Error("파일의 크기는 최대 10mb입니다.")
        } 
        let fileDataSize = (file_size / 1024 / 1024)

        fileType["file_size"] = `${fileDataSize.toFixed(2)} mb`
        setFileType(fileType)

      } catch (err) {
        throw err
      }

      setValue("file" , file)
    }

  }, [ setError, setValue ])

  return { fileType, changeFileData }
}