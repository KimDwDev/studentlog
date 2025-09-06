

export const TeacherMakeClassroomMakeFormFetch = async ( url ,datas ,computerNumber ,setComputerNumber, setError ) => {
  try {
    const response = await fetch(url, {
      method : "POST",
      headers : {
        "Content-Type" : "application/json",
        "X-Requested-With" : "XMLHttpRequest",
        "User-Computer-Number" : computerNumber,
      },
      body : JSON.stringify(datas),
      credentials : "include",
    })

    if (!response.ok) {
      if (response.status === 401) {
        alert("인증에 문제가 발생했습니다 다시 로그인 해주세요")
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        window.location.href = "/login/"
        throw new Error("세션 만료")
      } else if (response.status === 403) {
        alert("등록된 회원만 이용이 가능합니다.")
        window.location.href = "/"
        throw new Error("등록되지 않은 회원")
      } else if (response.status === 404) {
        setError("class_name", {
          type : "manual",
          message : "반이름이 중복됩니다.",
        })
        throw new Error("중복된 반이름")
      } else if (response.status === 406) {
        setError("class_number", {
          type : "manual",
          message : "학년에 반이 겹칩니다",
        })
        setError("grade", {
          type : "manual",
          message : "학년에 반이 겹칩니다",
        })
        throw new Error("학년 반이 겹칩니다")
      } else if (response.status === 400) {
        alert("클라이언트 폼을 확인해주세요")
        throw new Error("클라이언트 폼의 문제가 발생합니다")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다")
        throw new Error("서버에 오류가 발생했습니다")
      } else {
        alert("오류가 발생했습니다")
        throw new Error(`오류가 발생했습니다 오류 번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data

  } catch (err) {
    throw err
  }
}