

export const TeacherClassroomGetContentsListFetch = async ( url, computerNumber, setComputerNumber ) => {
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
      if (response.status === 400) {
        alert("클라이언트에서 보낸 값을 다시 확인해주세요")
        throw new Error("클라이언트에서 보낸 값을 다시 확인해주세요")
      } else if (response.status === 401) {
        alert("세션이 만기 되었습니다 다시 로그인해주세요")
        localStorage.removeItem("bnvs_computer_number")
        setComputerNumber("")
        window.location.href = "/login/"
        throw new Error("세션 만기")
      } else if (response.status === 403) {
        alert("등록 회원만 이용할 수 있는 서비스 입니다")
        window.location.href = "/"
        throw new Error("등록이 안된 유저")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다")
        throw new Error("서버에 오류가 발생했습니다.")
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