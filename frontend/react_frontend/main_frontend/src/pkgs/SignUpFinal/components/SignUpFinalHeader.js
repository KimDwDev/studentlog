

export const SignUpFinalHeader = ({ userType }) => {
  return (
    <div className="signup3-student-body-ment">
      <b>{userType === "student" ? "학생" : "선생님"}으로 가입하기</b>
      <div className="signup3-student-body-ment-ment">아래의 사용자 정보를 입력 해주세요!</div>
    </div>
  )
}