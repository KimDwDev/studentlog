

export const TeacherShareFileDeleteAndShareFetch = async ( url, datas, computerNumber, setComputerNumber ) => {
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
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        alert("세션이 만료되었습니다.")
        window.location.href = "/login/"
        throw new Error("세션이 만료되었습니다.")
      } else if (response.status === 406) {
        alert("선생님 외에는 이 서비스를 이용할 수 없습니다.")
        window.location.href = "/"
        throw new Error("선생님 외에 유저가 서비스 이용하려고 함")
      } else if (response.status === 400) {
        alert("클라이언트에서 보낸 폼에 문제가 있습니다.")
        throw new Error("클라이언트 폼에서 보낸 데이터에 문제가 있습니다.")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다.")
        throw new Error("서버에 오류가 발생했습니다.")
      } else {
        alert("오류가 발생했습니다.")
        throw new Error(`오류가 발생했습니다 오류 번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data

  } catch (err) {
    throw err
  }
}