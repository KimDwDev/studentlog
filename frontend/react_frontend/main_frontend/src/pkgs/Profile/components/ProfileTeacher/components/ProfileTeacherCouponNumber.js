import { useProfileTeacherCloseCouponModalHook, useProfileTeacherInputCouponNumberHook } from "../hooks"
export const ProfileTeacherCouponNumber = ({modalRef, computerNumber, setComputerNumber}) => {
  const { clickCloseModalBtn } = useProfileTeacherCloseCouponModalHook(modalRef)
  const { register, handleSubmit, errors, onSubmit } = useProfileTeacherInputCouponNumberHook(computerNumber, setComputerNumber, modalRef)
  return (
    <dialog className="coupon-auth-background" ref={modalRef}>
      <div className="coupon-auth-array">
        <div className="coupon-auth-container">
          <b className="b">
            {errors.first_number?.message
              ? errors.first_number.message
              : errors.second_number?.message
              ? errors.second_number.message
              : errors.third_number?.message
              ? errors.third_number.message
              : errors.forth_number?.message
              ? errors.forth_number.message
              : "비앤브이러닝에서 제공된 쿠폰 번호 입력후 인증하기 버튼을 눌러주세요"}
          </b>
          <form className="coupon-auth-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="coupon-auth-input">
              <input
                className="couponInputNumber"
                type="number"
                {...register("first_number")}
              />
              <input
                className="couponInputNumber"
                type="number"
                {...register("second_number")}
              />
              <input
                className="couponInputNumber"
                type="number"
                {...register("third_number")}
              />
              <input
                className="couponInputNumber"
                type="number"
                {...register("forth_number")}
              />
            </div>
            <div style={{ display: "flex", gap: "23px" }}>
              <button type="submit">인증하기</button>
              <button className="a closeModalBtn" onClick={clickCloseModalBtn}>
                닫기
              </button>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
}