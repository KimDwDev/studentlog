import { useProfileTeacherChangePhoneDataHook, useProfileTeacherGetUserDataHook, useProfileTeacherPhoneNumberFormHook } from "../hooks"

export const ProfileTeacherMain = ({ computerNumber, setComputerNumber }) => {
  const { userName, userEmail, userBirthDay, phoneLists, setPhoneLists } = useProfileTeacherGetUserDataHook(computerNumber, setComputerNumber)
  const { changeData } = useProfileTeacherChangePhoneDataHook(setPhoneLists)
  const { phoneErrorMsg, clickChangePhoneNumberBtn } = useProfileTeacherPhoneNumberFormHook(phoneLists, computerNumber, setComputerNumber)

  return (
    <>
      {/* 이름 */}
      <div className="accountpage-component1">
        <div className="accountpage-component1-title">
          <b className="a">이름</b>
        </div>
        <div className="accountpage-component12-body">
          {
            userName
          }
        </div>
      </div>

      {/* 이메일 */}
      <div className="accountpage-component1">
        <div className="accountpage-component1-title">
          <b className="a">이메일</b>
        </div>
        <div className="accountpage-component12-body">
          {
            userEmail
          }
        </div>
      </div>

      {/* 생년월일 */}
      <div className="accountpage-component1">
        <div className="accountpage-component1-title">
          <b className="a">생년월일</b>
        </div>
        <div className="accountpage-component12-body">
          {
            userBirthDay
          }
        </div>
      </div>

      {/* 휴대폰 번호 */}
      <div className="accountpage-component1">
        <div className="accountpage-component1-title">
          <b className="a">휴대폰 번호</b>
        </div>
        <div className="accountpage-component1-body">
          <div>
            <input
              type = "text"
              className = "firstPhoneNumber"
              value={ phoneLists && phoneLists.length === 3 ? phoneLists[0] : undefined }
              maxLength = {3}
              onChange = {changeData}
            /> - <input
              type = "text"
              className = "middlePhoneNumber"
              value={ phoneLists && phoneLists.length === 3 ? phoneLists[1] : undefined }
              maxLength = {4}
              onChange = {changeData}
            /> - <input
              type = "text"
              className = "lastPhoneNumber"
              value = { phoneLists && phoneLists.length === 3 ? phoneLists[2] : undefined }
              onChange = {changeData}
              maxLength = {4}
            />
          </div>
          <button onClick = {clickChangePhoneNumberBtn} className = "changePhoneNumberBtn">
          변경
        </button>
        </div>
        {
          phoneErrorMsg && <p>{phoneErrorMsg}</p>
        }
      </div>

    </>
  ) 
}