

export const TeacherNoticeGetNoticeListFetch = async ( url, datas, computerNumber, setComputerNumber ) => {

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
      } else if (response.status === 400) {
        alert("클라이언트에서 보낸 폼에 문제가 있음")
        throw new Error("클라이언트에서 보낸 폼에 문제가 있습니다.")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다.")
        throw new Error("서버에 오류가 발생했습니다.")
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
