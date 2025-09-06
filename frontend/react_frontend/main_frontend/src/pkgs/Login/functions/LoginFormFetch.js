

export const LoginFormFetch = async ( url, datas, setError ) => {
  try {
    const response = await fetch(url, {
      method : "POST",
      headers : {
        "Content-Type" : "application/json",
        "X-Requested-With" : "XMLHttpRequest",
      },
      body : JSON.stringify(datas),
      credentials : "include",
    })

    // 오류 처리
    if (!response.ok) {
      if (response.status === 400) {
        alert("클라이언트 폼을 확인해주세요")
        throw new Error("클라이언트 폼을 확인해주세요")
      } else if (response.status === 404) {
        setError("email", {
          type : "maunal",
          message : "이메일을 찾을수가 없습니다."
        })
        throw new Error("이메일을 찾을수가 없습니다")
      } else if (response.status === 406) {
        setError("password", {
          type : "maunal",
          message : "비밀번호가 다릅니다.",
        })
        throw new Error("비밀번호가 다릅니다")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다.")
        throw new Error("서버에 오류가 발생했습니다")
      } else {
        alert("오류가 발생했습니다")
        throw new Error(`에러가 발생했습니다 에러번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data

  } catch (err) {
    throw err
  }
}