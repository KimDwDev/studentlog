

export const ProfileTeacherModifyPasswordFetch = async ( url, datas, computerNumber, setComputerNumber, setError ) => {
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
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        alert("세션이 만료되었습니다")
        window.location.href = "/login/"
        throw new Error("세션이 만료되었습니다")
      } else if (response.status === 400) {
        alert("클라이언트 폼에 문제가 있습니다.")
        throw new Error("클라이언트 폼에 문제가 있습니다.")
      } else if (response.status === 406) {
        setError("origin_password", {
          type : "manual",
          message : "기존 비밀번호를 다시 확인해주세요",
        })
        throw new Error("기존의 비밀번호가 다름")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다.")
        throw new Error("서버에 오류가 발생했습니다.")
      } else {
        throw new Error(`서버에 오류가 발생했습니다 오류번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data

  } catch (err) {
    throw err
  }
}