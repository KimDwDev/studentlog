import { useForm } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useCallback, useState } from "react"
import { TeacherNoticeUploadFileFetch } from "../functions"

export const useTeacherNoticeFormHook = (classId, computerNumber, setComputerNumber, setChangeForm) => {
  const schema = yup.object({
    notice_title : yup.string().max(70, "제목은 최대 70글자만 가능합니다.").required("제목은 필수 입력사항입니다."),
    notice_comment : yup.string().max(1500,"내용은 최대 1500글자 입니다.").required("내용은 필수 입력사항입니다."),
  })

  const { register, handleSubmit, formState : { errors }, setValue, setError } = useForm({
    resolver : yupResolver(schema)
  })

  const [ dataList, setDataList ] = useState([])

  const onSubmit = async (data) => {
    data["class_id"] = classId;
    const dataKeys = Object.keys(data);
  
    const valueKeys = ["notice_title", "notice_comment", "class_id"];
    const formData = new FormData();
  
    // 데이터 추가
    dataKeys.forEach((dataKey) => {
      if (valueKeys.includes(dataKey)) {
        formData.append(dataKey, data[dataKey]);
      } else {
        const dataSet = data[dataKey]
        const dataSetKeyName = Object.keys(dataSet)
        formData.append("notice_files",dataSet[dataSetKeyName]);
      }
    });

  
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL;
    const url = `${go_backend_url}/auth/notice/create`;
    const response = await TeacherNoticeUploadFileFetch(url, formData, computerNumber, setComputerNumber);
    if (response) {
      alert(response["message"]);

      // 데이터 셋 초기화 
      setChangeForm(prev => !prev)
    }

    
  };

  const uploadFileList = useCallback((event) => {
    if (event.target.id === "noticeDatas") {
      const files = event.target.files

      let fileSize = 0
      if (files && files.length > 0) {

        const fileNameList = []

        Array.from(files).forEach((file) => {
          const fileName = file.name
          fileSize += file.size
          setValue(fileName, file)
          fileNameList.push(fileName)
        })

        // 파일 크기 확인 
        try {
          if (fileSize > 10 * 1024 * 1024 ) {
            alert("10mb 이상의 파일은 올릴 수 없습니다.")
            setError("notice_title", {
              type : "manual",
              message : "10mb 이상의 파일은 올릴 수 없음"
            })
            throw new Error("10mb 이상의 파일 올림")
          }
        } catch (err) {
         throw err
        }

        setDataList(fileNameList)

      }
    }
  }, [ setValue, setError ])


  return { register, handleSubmit, errors, onSubmit ,dataList, uploadFileList }
}