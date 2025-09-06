

export const TeacherContentsGetClassroomDetailFetch = async ( url, computerNumber, setComputerNumber ,datas ) => {
  try {
    const response = await fetch(url, {
      method : "POST",
      headers : {
        "Content-Type" : "application/json",
        "User-Computer-Number" : computerNumber,
        "X-Requested-With" : "XMLHttpRequest",
      },
      body : JSON.stringify(datas),
      credentials : "include",
    })

    if (!response.ok) {
      if (response.status === 401) {
        alert("세션 만료")
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        window.location.href = "/login/"
        throw new Error("인증에 오류가 발생했습니다 다시 로그인해주세요")
      } else if (response.status === 403) {
        alert("등록된 선생님만 이용이 가능합니다")
        window.location.href = "/"
        throw new Error("미등록 선생님")
      } else if (response.status === 417) {
        alert("만료되었습니다 재등록 해주세요")
        window.location.href = "/"
        throw new Error("등록 만료 선생")
      } else if (response.status === 400) {
        alert("클라이언트 폼을 확인해주세요")
        throw new Error("클라이언트 폼 문제 발생")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다")
        throw new Error("서버에 오류가 발생했습니다")
      } else {
        alert("오류 발생")
        throw new Error(`오류 발생 오류번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data

  } catch (err) {
    throw err
  }
}