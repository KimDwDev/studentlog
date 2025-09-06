

export const SignUpFinalFetch = async ( url, datas, setError ) => {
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

    if (!response.ok) { 
      if (response.status === 400) {
        alert("클라이언트 폼을 다시 확인해주세요")
        throw new Error("클라이언트에서 보낸 폼에 문제가 있습니다")
      } else if (response.status === 406) {
        setError("email", {
          type : "manual",
          message : "이미 존재하는 이메일 입니다.",
        })
        throw new Error("중복된 이메일")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다.")
        throw new Error("서버에 오류가 발생했습니다.")
      } else if (response.status === 501) {
        setError("user_birthday", {
          type : "manual",
          message : "선생님은 만 20세 이상만 회원가입 가능",
        })
        throw new Error("선생님은 만 20세 이상만 가능합니다")
      } else if (response.status === 510) {
        setError("user_birthday", {
          type : "manual",
          message : "학생은 만14세 ~ 만19세만 가입이 가능합니다",
        })
        throw new Error("학생은 만 14세 ~ 만 19세 회원가입 가능")
      } else {
        alert("오류가 발생했습니다.")
        throw new Error(`알수 없는 오류가 발생했습니다 오류번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data

  } catch (err) {
    throw err
  }
}