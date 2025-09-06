import { TeacherClassroomGetEmailFetch, TeacherClassroomGetTeacherNameFetch } from "../functions"
import { useEffect, useState } from "react"

export const useTeacherClassroomGetEmailAndTeacherNameHook = (computerNumber, setComputerNumber) => {
  const [ teacherName, setTeacherName ] = useState("")
  const [ email, setEmail ] = useState("")

  useEffect(() => {
    const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
    const email_url = `${go_backend_url}/auth/getemail`
    const teacher_name_url = `${go_backend_url}/auth/getusername`
  
    const getFunc = async (type, url, computerNumber, setComputerNumber, setFunc) => {
        try {
          let response;
          if (type === "email") {
            response = await TeacherClassroomGetEmailFetch(url, computerNumber, setComputerNumber);
            if (response) {
              setFunc(response["email"]);
            }
          } else if (type === "user_name") {
            response = await TeacherClassroomGetTeacherNameFetch(url, computerNumber, setComputerNumber);
            if (response) {
              setFunc(response["user_name"]);
            }
          }
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    
      if ( computerNumber ) {
        const fetchData = async () => {
          await getFunc("email", email_url, computerNumber, setComputerNumber,setEmail);
          await getFunc("user_name", teacher_name_url, computerNumber, setComputerNumber, setTeacherName);
        };
    
        fetchData();
      }
    
    }, [computerNumber, setComputerNumber]);

    return { email, teacherName }
}