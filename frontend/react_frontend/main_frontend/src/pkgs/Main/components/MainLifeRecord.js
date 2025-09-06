import { useMainLifeRecordGoUrlBtnHook } from "../hooks"

// 이미지
import betabtn from "../assets/img/betabtn.png"
import ChevronRight from "../assets/img/ChevronRight.svg"
import record from "../assets/img/setc.png"

export const MainLifeRecord = () => {
  const { clickMainLifeRecordGoUrlBtn } = useMainLifeRecordGoUrlBtnHook()

  return (
    <div className="section-record">
      <div className="section-record-top">
        <div className="section-record-title">
          <b className="section-contents-detail">AI생기부 작성 </b>
          <img className="icon-beta" alt="" src={ betabtn } />
        </div>
        <div className="section-record-body">
          <img className="section-contents-img-icon"  alt="" src = { record } />
          {/* <div className="section-record-inform">
            <div className="section-record-img">
              <b className="section-contents-detail">IMG</b>
            </div>
            <b className="section-record-inform-text">
              <div>과목, 성취도, ... 를 입력해 학생 맞춤 <br />
              생기부를 작성 해보세요</div>
            </b>
          </div>
          <div className="section-record-conclusion">
            <b className="section-record-conclusion-text">통계 : 스마트폰 사용 시간 데이터를 수집하고 분석하는 과정에서, 표본 추출의 원리와 모평균을 정확하게 추정함. 통계 프로그램을 활용해 데이터를 시각적으로 표현하고, 그 결과를 바탕으로 문제 해결을 위한 창의적인 대안을 제시함. 수업 중 활발히 질문을 던지며 탐구심을 발휘하고, 동료 학생들과의 협력 프로젝트에서도 리더십을 발휘함. 데이터 사이언스와 인공지능에 대한 강한 관심을 보여 관련 동아리 활동 및 온라인 강의를 수강함. 진로 상담을 통해 데이터 사이언스에 대한 강한 열정을 확인할 수 있었음. 또한, 통계의 개념을 실생활에 적용하는 능력이 뛰어나며, 이론적 탐구와 실험적 분석을 통해 깊이 있는 학습을 진행함.</b>
          </div> */}
        </div>
      </div>
      <div className="section-record-bottom">
        <b id = "mainLifeRecordGoUrlBtnB" className="section-contents-detail" onClick = {clickMainLifeRecordGoUrlBtn} >AI생기부 작성 바로가기 </b>
        <img id = "mainLifeRecordGoUrlBtnImg" className="chevronright-icon" alt="" src={ ChevronRight } onClick = {clickMainLifeRecordGoUrlBtn} />
      </div>
    </div>
  )
}