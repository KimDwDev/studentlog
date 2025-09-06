import { useProfileHeaderCheckUploadFileHook, useProfileHeaderGetProfileImgHook, useProfileHeaderUploadFileFormHook } from "../hooks"

// 이미지
import AccountPageProfileImg from "../assets/img/AccountPage-profile-img.svg"

export const ProfileHeaderProfile = ({ computerNumber, setComputerNumber }) => {
  
  const { profileImg } = useProfileHeaderGetProfileImgHook(computerNumber, setComputerNumber)
  const { handleSubmit, onSubmit, setValue } = useProfileHeaderUploadFileFormHook(computerNumber, setComputerNumber)
  const { uploadFile ,fileName } = useProfileHeaderCheckUploadFileHook(setValue)
 
  return (
    <div className="accountpage-profile-container">
      <img className="accountpage-profile-img-icon" alt="" src={  profileImg ? profileImg : AccountPageProfileImg } />
      
      <form encType="multipart/form-data" onSubmit = {handleSubmit(onSubmit)}>
        <div className="accountpage-profile-img-btn">
          <div className="a">
            <input 
              type="file"
              style={{ display: "none" }}
              onChange = {uploadFile}
              id="fileInput"
            />
            <label className = "profileBtn" htmlFor="fileInput">
              프로필 사진 업로드
            </label>
          </div>
          <div className = "profileFileName">
            {fileName}
          </div>
          <button type="submit" className = "profileSubmit">
            변경
          </button>
        </div>
      </form>
    </div>
  )
}

