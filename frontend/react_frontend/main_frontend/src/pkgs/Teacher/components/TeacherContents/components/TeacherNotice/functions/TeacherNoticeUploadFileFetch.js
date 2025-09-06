

export const TeacherNoticeUploadFileFetch = async ( url, formData, computerNumber, setComputerNumber ) => {
  try {
    const response = await fetch(url, {
      method : "POST",
      headers : {
        "User-Computer-Number" : computerNumber
      },
      body : formData,
      credentials : "include",
    })

    if (!response.ok) {
      if (response.status === 401) {
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        alert("세션이 만료되었습니다.")
        window.location.href = "/login/"
        throw new Error("세션 만료")
      } else if (response.status === 406) {
        alert("선생님만 이용 가능한 서비스 입니다.")
        throw new Error("선생님 외에 서비스 이용")
      } else if (response.status === 400){
        alert("클라이언트 폼에 문제 발생")
        throw new Error("클라이언트 폼에 오류가 발생했습니다.")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다.")
        throw new Error("서버에 오류 발생")
      } else {
        alert("오류가 발생했습니다.")
        throw new Error(`오류가 발생했습니다 오류번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data

  } catch (err) {
    throw err
  }

}