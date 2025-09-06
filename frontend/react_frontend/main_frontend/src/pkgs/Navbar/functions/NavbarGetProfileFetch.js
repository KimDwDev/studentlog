

export const NavbarGetProfileFetch = async ( url, computerNumber, setComputerNumber ) => {

  try {

    const response = await fetch(url, {
      method : "GET",
      headers : {
        "Content-Type" : "application/json; charset=utf-8",
        "User-Computer-Number" : computerNumber,
        "X-Requested-With" : "XMLHttpRequest",
      },
      credentials : "include",
    })

    if (!response.ok) {
      if (response.status === 401) {
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        alert("세션이 만료되었습니다 다시 로그인해주세요")
        window.location.href = "/login/"
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다")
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