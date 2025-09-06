import { useCallback, useEffect, useRef } from "react";

export const useLogoutUser = (computerNumber, setComputerNumber) => {
  const isReloading = useRef(false); // useRef로 변수 생성

  const LogoutUser = async (url, computerNumber, setComputerNumber) => {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "User-Computer-Number": computerNumber,
        },
        credentials: "include",
      });

      if (!response.ok) {
        if (response.status === 401) {
          setComputerNumber("");
          localStorage.removeItem("bnvs_computer_number");
          alert("인증에 문제가 발생했습니다. 다시 로그인 해주세요.");
          throw new Error("인증에 문제가 발생했습니다. 다시 로그인 해주세요.");
        } else if (response.status === 500) {
          alert("서버에 오류가 발생했습니다.");
          throw new Error("서버에 오류가 발생했습니다.");
        } else {
          alert("오류가 발생했습니다.");
          throw new Error(`오류가 발생했습니다. 오류번호: ${response.status}`);
        }
      }

      const data = await response.json();
      return data;
    } catch (err) {
      throw err;
    }
  };

  const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL;

  const getOutPage = useCallback(async (event) => {
    if (isReloading.current) return; // isReloading을 current로 사용

    const url = `${go_backend_url}/auth/logout`;
    localStorage.removeItem("bnvs_computer_number");
    const response = await LogoutUser(url, computerNumber, setComputerNumber);

    if (response) {
      setComputerNumber("");
    }
  }, [go_backend_url, computerNumber, setComputerNumber]);

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      isReloading.current = true; 
      setTimeout(() => { isReloading.current = false; }, 1000);
      getOutPage(event);
    };

    if (computerNumber) {
      window.addEventListener("beforeunload", handleBeforeUnload);
    }

    return () => {
      if (computerNumber) {
        window.removeEventListener("beforeunload", handleBeforeUnload);
      }
    };
  }, [getOutPage, computerNumber]);

}
