import { useProfileTeacherClickCouponModalBtnHook } from "../hooks"
import { ProfileTeacherCouponNumber } from "./ProfileTeacherCouponNumber"

export const ProfileTeacherCoupon = ({ computerNumber, setComputerNumber }) => {
  const {  modalRef, clickDialogBtn} = useProfileTeacherClickCouponModalBtnHook()

  return (
    <div className="accountpage-coupon-container">
      <div className="accountpage-name">
        서비스 이용 인증
      </div>
      {/* 쿠폰 입력 창 */}
      <div className="accountpage-coupon-btn-contain">
        <div className="accountpage-coupon-ment-btn">
          <div>제공된 쿠폰 번호 입력 후 서비스를 이용해 주세요!</div>
          <div className="accountpage-coupon-btn" onClick = { clickDialogBtn }>

            <div className="a accessBtn" onClick = { clickDialogBtn }>
              인증하기
            </div>  
            <ProfileTeacherCouponNumber modalRef = { modalRef } computerNumber = {computerNumber} setComputerNumber = {setComputerNumber} />
          </div>
        </div>
      </div>
    </div>
  )
}