

export const TeacherNavbarGetProfileImgFetch = async ( url, computer_number, setComputerNumber ) => {
  try {

    const response = await fetch(url, {
      method : "GET",
      headers : {
        "Content-Type" : "application/json; charset=utf-8",
        "User-Computer-Number" : computer_number,
        "X-Requested-With" : "XMLHttpRequest"
      },
      credentials : "include",
    })

    if (!response.ok) {
      if (response.status === 500) {
        alert("서버에 오류가 발생했습니다")
        throw new Error("서버에 오류가 발생했습니다")
      } else if (response.status === 401) {
        alert("세션이 만료되었습니다")
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        window.location.href = "/user/login"
        throw new Error("세션 만료")
      } else if (response.status === 403) {
        alert("등록 회원만 이용할 수 있는 서비스 입니다")
        window.location.href = "/"
        throw new Error("등록이 안된 유저")
      } else {
        throw new Error(`오류가 발생했습니다 오류번호: ${response.status}`)
      }
    }

    const data = await response.json()

    return data

  } catch (err) {
    throw err
  }
}