import { useCallback } from "react"
import { TeacherClassroomDeleteClassRoomFetch } from "../functions"

export const useTeacherClassroomClickActionBtnHook = (computerNumber, setComputerNumber, setContentsList) => {
  const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL

  const clickOptionBtn = useCallback((event) => {
    if (event.target.className === "school-icon schoolIconImg") {
      const optionDivBox = event.target.closest(".subjectmanage-contentlist-row-9")
      const deleteBox = optionDivBox.querySelector(".schoolOptionBox")
      deleteBox.hidden = !deleteBox.hidden
    }

  }, [ ])

  const clickDeleteBtn = useCallback((event) => {
    if (event.target.className === "schoolOptionDeleteBox") {
      const deleteDivData = event.target.closest(".subjectmanage-contentlist-row-9")
      const checkBoxDiv = deleteDivData.querySelector(".schoolOptionDeleteCheckBox")
      checkBoxDiv.hidden = !checkBoxDiv.hidden
    }
  },[  ])

  const clickDeleteCheckBtn = useCallback( async (event) => {
    if (event.target.className === "schoolOptionDeleteCheckBoxNo") {
      const optionDivBox = event.target.closest(".subjectmanage-contentlist-row-9")
      const optionBox = optionDivBox.querySelector(".schoolOptionBox")
      const checkBox = optionDivBox.querySelector(".schoolOptionDeleteCheckBox")
      const checkBtnBox = optionDivBox.querySelector(".schoolOptionDeleteCheckBoxText")
      Array.from([ optionBox, checkBox, checkBtnBox ]).forEach((box) => {box.hidden = true})
    } else if (event.target.className === "schoolOptionDeleteCheckBoxYes") {
      const madoDivBox = event.target.closest(".subjectmanage-contentlist-row")
      const classId = madoDivBox.getAttribute("data-classid")
      const classNumber = madoDivBox.getAttribute("data-classnumber")
      const url = `${go_backend_url}/auth/teacher/classroom/delete`
      const data = {
        class_id : classId,
      }

      const response = await TeacherClassroomDeleteClassRoomFetch(url, computerNumber, setComputerNumber, data)

      if (response) {
        alert(response["message"])
        setContentsList(prevData => {
          const newData = [...prevData]; 
          newData.splice(+classNumber, 1); 
          return newData;
        });
      }
    }

  }, [ go_backend_url, computerNumber, setComputerNumber, setContentsList ])

  return { clickOptionBtn, clickDeleteBtn, clickDeleteCheckBtn  }
}