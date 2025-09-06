

export const ProfileTeacherCouponNumberFetch = async ( url, datas, computerNumber, setComputerNumber, setError ) => {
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
        alert("세션이 만료 되었습니다.")
        window.location.href = "/login/"
        throw new Error("세션이 만료 되었습니다.")
      } else if (response.status === 424) {
        alert("선생님만 이용할 수 있는 서비스 입니다.")
      } else if (response.status === 406) {
        alert("이미 활성화된 유저 입니다.")
        setError("first_number", {
          type : "manual",
          message : "이미 활성화된 유저 입니다.",
        })
        throw new Error("다른 유저가 사용된 쿠폰")
      } else if (response.status === 404) {
        alert("쿠폰 번호를 다시 확인하세요")
        setError("first_number", {
          type : "manual",
          message : "쿠폰번호를 다시 확인하세요"
        })
        throw new Error("쿠폰번호 오류")
      } else if (response.status === 510) {
        alert("이미 사용한 쿠폰 입니다.")
        setError("first_number", {
          type : "manual",
          message : "이미 사용한 쿠폰"
        })
        throw new Error("이미 사용한 쿠폰")
      } else if (response.status === 400) {
        alert("클라이언트에서 보낸 폼이 문제가 있습니다.")
        throw new Error("클라이언트 폼에 문제가 있음")
      } else if (response.status === 500) {
        alert("서버에 오류가 발생했습니다")
        throw new Error("서버에 오류가 발생했습니다")
      } else {
        alert("에러가 발생했습니다.")
        throw new Error(`에러가 발생했습니다 에러 번호: ${response.status}`)
      }
    }

    const data = await response.json()
    return data


  } catch (err) {
    throw err
  }

}