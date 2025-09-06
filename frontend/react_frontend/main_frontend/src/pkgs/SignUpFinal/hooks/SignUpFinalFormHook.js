import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { SignUpFinalFetch } from "../functions";

export const useSignUpFinalFormHook = (userType, termAgree3) => {
  const schema = yup.object({
    email: yup
      .string()
      .email("이메일 형식을 지켜주시길 바랍니다.")
      .required("이메일은 필수 입력사항입니다."),
    password: yup
      .string()
      .min(4, "비밀번호는 최소 4글자 입니다.")
      .max(16, "비밀번호는 최대 16글자 입니다.")
      .required("비밀번호는 필수로 입력해야 합니다."),
    confirm_password: yup
      .string()
      .oneOf([yup.ref("password")], "비밀번호가 다릅니다.")
      .required("비밀번호 확인은 필수입니다."),
    user_name: yup
      .string()
      .max(30, "이름은 최대 30글자 입니다.")
      .required("이름은 필수 입력사항입니다."),
    user_birthday: yup
      .date()
      .transform((value, originValue) => {
        return originValue === "" ? null : value;
      })
      .required("생일은 필수로 입력해야 하는 사항입니다."),
  });

  const { register, handleSubmit, formState: { errors }, setError } = useForm({
    resolver: yupResolver(schema),
  });

  const calculateAge = (birthDate) => {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const onSubmit = async (data) => {
    delete data["confirm_password"];

    data["user_type"] = String(userType).toUpperCase();
    data["user_term_agree_3"] = termAgree3;

    // 생일 확인하기 
    try {
      const age = calculateAge(data["user_birthday"]);

      if (userType === "student") {
        if (age < 14 || age > 19) {
          setError("user_birthday", {
            type : "manual",
            message : "학생은 만 14 ~ 19세 까지 가입이 가능합니다.",
          })
          throw new Error("중학생 ~ 고등학생만 가입이 가능합니다");
        }
      } else if (userType === "teacher") {
        if (age < 20) {
          setError("user_birthday", {
            type : "manual",
            message : "선생님은 만 20세 이상만 가입이 가능합니다."
          })
          throw new Error("선생님은 만 20세 이상만 가능");
        }
      }
      
      // 날짜 파싱 
      const user_birthday = data["user_birthday"]
      const user_birthday_year = user_birthday.getFullYear();
      const user_birthday_month = String(user_birthday.getMonth() + 1).padStart(2, '0'); 
      const user_birthday_day = String(user_birthday.getDate()).padStart(2, '0');

      data["user_birthday"] = `${user_birthday_year}-${user_birthday_month}-${user_birthday_day}`

      const go_backend_url = process.env.REACT_APP_GO_BACKEND_URL
      const url = `${go_backend_url}/user/signup`
      const response = await SignUpFinalFetch(url, data, setError)
      if (response) {
        alert(response["message"])
        
        const frontend_url = process.env.REACT_APP_FRONTEND_URL

        window.location.href = `${frontend_url}/login`
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  return { register, handleSubmit, errors, onSubmit };
}
