

export const TeacherClassroomGetTeacherNameFetch = async ( url, computerNumber, setComputerNumber ) => {
  try {

    const response = await fetch(url, {
      method : "GET",
      headers : {
        "Content-Type" : "application/json",
        "User-Computer-Number" : computerNumber,
        "X-Requested-With" : "XMLHttpRequest",
      },
      credentials : "include",
    })

    if (!response.ok) {
      if (response.status === 401 ) {
        alert("인증에 문제가 있습니다 다시 로그인 해주시길 바랍니다")
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        window.location.href = "/login/"
        throw new Error("인증에 오류가 있습니다 다시 로그인 해주세요")
      } else if ( response.status === 403 ) {
        alert("등록 회원만 이용할 수 있는 서비스 입니다")
        window.location.href = "/"
        throw new Error("동록 회원만 이용할 수 있습니다")
      } else if ( response.status === 500  ) {
        alert("서버에 오류 발생")
        throw new Error("서버에 오류가 발생했습니다")
      } else {
        alert("오류가 발생했습니다")
        throw new Error(`오류가 발생했습니다 오류번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data

  } catch (err) {
    throw err
  }
}