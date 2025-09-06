import { useMainHeaderGoUrlBtnHook } from "../hooks"

// 이미지
import AIimg from "../assets/img/AIcover.png"
import Bigdataimg from "../assets/img/BDcover.png"
import pythonimg from "../assets/img/CODEcover.png"
import ChevronRight from "../assets/img/ChevronRight.svg"

export const MainCourse = () => {
  const { clickMainHeaderGoCourse } = useMainHeaderGoUrlBtnHook()
  return (
    <div className="section-contents">
      <div className="section-contents-top">
        <b className="mainimg-title">비앤브이러닝 오리지널 콘텐츠</b>
        <div className="section-contents-list">
          <div className="section-contents1">
            <img className="section-contents-img-icon" alt="" src={AIimg} />
            <div style={{ paddingLeft: "10px" }}>
              <div className="section-contents-t">
                비앤브이러닝 오리지널 코스 : 파이썬 알고리즘(1) 키오스크
                프로젝트
              </div>
              <div className="hash-tag">
                <div className="tag tblue">난이도: 상</div>
                <div className="tag tgreen">인공지능</div>
                <div className="tag torange">LMS</div>
              </div>
            </div>
          </div>
          <div className="section-contents1">
            <img
              className="section-contents-img-icon"
              alt=""
              src={Bigdataimg}
            />
<div style={{ paddingLeft: "10px" }}>
              <div className="section-contents-t">
                비앤브이러닝 오리지널 코스 : 파이썬 알고리즘(1) 키오스크
                프로젝트
              </div>
              <div className="hash-tag">
                <div className="tag tblue">난이도: 상</div>
                <div className="tag tgreen">인공지능</div>
                <div className="tag torange">LMS</div>
              </div>
            </div>
          </div>
          <div className="section-contents1">
            <img className="section-contents-img-icon" alt="" src={pythonimg} />
            <div style={{ paddingLeft: "10px" }}>
              <div className="section-contents-t">
                비앤브이러닝 오리지널 코스 : 파이썬 알고리즘(1) 키오스크
                프로젝트
              </div>
              <div className="hash-tag">
                <div className="tag tblue">난이도: 상</div>
                <div className="tag tgreen">인공지능</div>
                <div className="tag torange">LMS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section-contents-bottom">
        <b
          id="mainHeaderGoCourseBtbB"
          className="section-contents-detail"
          onClick={clickMainHeaderGoCourse}
        >
          모든 코스 보기
        </b>
        <img
          id="mainHeaderGoCourseBtnImg"
          className="chevronright-icon"
          alt=""
          src={ChevronRight}
          onClick={clickMainHeaderGoCourse}
        />
      </div>
    </div>
  );
}