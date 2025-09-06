

export const TeacherHeaderGetClassNameFetch = async ( url, data ,computerNumber, setComputerNumber ) => {
  try {
    const response = await fetch(url, {
      method : "POST",
      headers : {
        "Content-Type" : "application/json",
        "User-Computer-Number" : computerNumber,
        "X-Requested-With" : "XMLHttpRequest",
      },
      body : JSON.stringify(data),
      credentials : "include",
    })

    if (!response.ok) { 
      if (response.status === 401) {
        setComputerNumber("")
        localStorage.removeItem("bnvs_computer_number")
        alert("세션이 만료되었습니다 다시 로그인해주세요")
        window.location.href = "/login/"
      } else if (response.status === 400) {
        alert("클라이언트에서 보낸값에 오류가 있습니다")
        throw new Error("클라이언트에서 보낸 값에 오류가 있습니다")
      } else if (response.status === 500) {
        alert("서버에 오류 발생")
        throw new Error("서버에 오류가 발생했습니다")
      } else {
        alert("오류가 발생했습니다")
        throw new Error(`오류가 발생했습니다 오류번호: ${response.status}`)
      }
    }

    const datas = await response.json()
    return datas

  } catch (err) {
    throw err
  }
}