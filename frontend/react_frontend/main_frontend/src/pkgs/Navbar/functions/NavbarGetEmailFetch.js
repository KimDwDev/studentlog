

export const NavbarGetEmailFetch = async ( url, computerNumber, setComputerNumber ) => {
  try {
    const response = await fetch(url, {
      method : "GET",
      headers : {
        "Content-Type" : "application/json",
        "X-Requested-With" : "XMLHttpRequest",
        "User-Computer-Number" : computerNumber,
      },
      credentials : "include",
    })

    if (!response.ok) {
      if (response.status === 401) {
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        alert("인증에 문제가 발생했습니다 다시 로그인 해주세요")
        window.location.href = "/login/"
        throw new Error("인증에 문제가 발생했습니다 다시 로그인 해주세요")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다")
        throw new Error("서버에 오류 발생")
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