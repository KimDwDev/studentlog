import "./assets/css/ProfileHeader.css"
import { ProfileHeaderProfile } from "./components"

export const ProfileHeader = ({ computerNumber, setComputerNumber }) => {
  return (
    <>
      <ProfileHeaderProfile computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} />
    </>
  )
}