import { useMainIntroduceGoUrlBtnHook } from "../hooks"
// 이미지
import betabtn from "../assets/img/betabtn.png"
import ChevronRight from "../assets/img/ChevronRight.svg"
import codesync from "../assets/img/codesync.png"
export const MainIntroduce = () => {
  const { clickMainIntroduceGoUrlBtn } = useMainIntroduceGoUrlBtnHook()
  return (
    <div className="section-codesync">
      <div className="section-codesync-top">
        <div className="section-codesync-title">
          <b className="section-contents-detail">코드싱크</b>
          <img className="icon-beta" alt="" src={betabtn} />
        </div>
        <div className="section-codesync-body">
            <img className="section-contents-img-icon" style={{objectFit:"cover", borderRadius:"8px", width:"50%"}} alt="" src={codesync} />
          <div className="section-codesync-tjfaud">
            <b className="section-codesync-tjfaud-title fs24">"스마트한 AI 튜터와 함께하는 선도적인 학습 경험!"</b>
            <b className="section-codesync-tjfaud-conten">
              <div>
                <div className="body-fs16">학생이 학습 방향을 고민하기 전에, AI가 먼저 학습을 주도하고 개인 맞춤형 학습 계획을 제시합니다. 최적의 학습 환경을 만나보세요.</div>
              </div>
            </b>
          </div>
        </div>
      </div>
      <div className="section-codesync-bottom">
        <b
          id="mainIntroduceGoUrlBtnB"
          className="section-contents-detail"
          onClick={clickMainIntroduceGoUrlBtn}
        >
          코드싱크 체험하기
        </b>
        <img
          id="mainIntroduceGoUrlBtnImg"
          className="chevronright-icon"
          alt=""
          src={ChevronRight}
          onClick={clickMainIntroduceGoUrlBtn}
        />
      </div>
    </div>
  );
}