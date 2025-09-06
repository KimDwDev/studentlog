import { useSignUpTermBodyCheckHook } from "../hooks"

export const SignUpTermBody = ({ setTermDic }) => {
  const { clickCheckBtn } = useSignUpTermBodyCheckHook(setTermDic)

  return (
    <div>
      {/* 필수1 */}
      <div className="signup2-terms-form2">
        <input
          id="userTermCheck1"
          className="unchecked-checkbox-icon uncheckBox user-term-agree1"
          type="checkbox"
          defaultChecked={false}
          onInput={clickCheckBtn}
        />

        <div className="signup2-terms-form2-form">
          <div className="signup2-terms-form2-form-title">
            <div className="signup2-terms-form2-form-title-check essential">
              [필수]
            </div>
            <div className="signup2-terms-form2-form-title-title">
              서비스 이용 약관에 동의합니다.
            </div>
          </div>
          <div className="signup2-terms-form2-form-body">
            <div className="lorem-ipsum-dolor-container1 terms_box">
              <p className="signup2-terms-form2-form-title-title-title">
                <b>비앤브이러닝 서비스 이용 약관</b>
              </p>
              <h2>제1조 (목적)</h2>
              <p>
                본 약관은 비앤브이러닝(이하 "회사")이 제공하는 모든 서비스(이하
                "서비스")의 이용 조건 및 절차, 회사와 회원 간의 권리, 의무 및
                책임 사항을 규정함을 목적으로 합니다.
              </p>

              <h2>제2조 (용어의 정의)</h2>
              <ul>
                <li>
                  <strong>"회원"</strong>이라 함은 본 약관에 동의하고 회사와
                  이용 계약을 체결하여 서비스를 이용하는 이용자를 말합니다.
                </li>
                <li>
                  <strong>"아이디(ID)"</strong>라 함은 회원의 식별과 서비스
                  이용을 위하여 회원이 설정하고 회사가 승인하는 문자와 숫자의
                  조합을 말합니다.
                </li>
                <li>
                  <strong>"비밀번호"</strong>라 함은 회원이 부여받은 아이디와
                  일치되는 회원임을 확인하고 비밀 보호를 위해 회원 자신이 정한
                  문자 또는 숫자의 조합을 말합니다.
                </li>
              </ul>

              <h2>제3조 (약관의 게시 및 개정)</h2>
              <p>
                회사는 본 약관의 내용을 회원이 쉽게 알 수 있도록 서비스 초기
                화면에 게시합니다. 회사는 관련 법령을 위배하지 않는 범위에서 본
                약관을 개정할 수 있으며, 개정 약관은 적용일자 및 개정 사유를
                명시하여 현행 약관과 함께 서비스 내에 최소 적용일자 7일 전부터
                적용일자 전일까지 공지합니다. 다만, 회원에게 불리한 약관 개정의
                경우에는 최소 30일 이상의 사전 유예 기간을 두고 공지합니다.
              </p>

              <h2>제4조 (이용 계약의 성립)</h2>
              <p>
                이용 계약은 회원이 되고자 하는 자(이하 "가입 신청자")가 약관의
                내용에 동의하고 회원 가입 신청을 하며, 회사가 이러한 신청에
                대하여 승낙함으로써 성립합니다. 회사는 다음 각 호에 해당하는
                신청에 대하여는 승낙을 하지 않을 수 있습니다:
              </p>
              <ul>
                <li>
                  가입 신청자가 이 약관에 의하여 이전에 회원 자격을 상실한 적이
                  있는 경우
                </li>
                <li>
                  허위의 정보를 기재하거나, 회사가 요구하는 내용을 기재하지 않은
                  경우
                </li>
                <li>
                  기타 이용 신청을 승낙하는 것이 회사의 기술상 현저한 지장이
                  있다고 판단되는 경우
                </li>
              </ul>

              <h2>제5조 (회원의 의무)</h2>
              <p>
                회원은 관계 법령, 본 약관의 규정, 이용 안내 및 서비스와 관련하여
                회사가 통지하는 사항 등을 준수하여야 하며, 기타 회사의 업무에
                방해되는 행위를 하여서는 안 됩니다. 회원은 서비스를 이용함에
                있어 다음 각 호의 행위를 하여서는 안 됩니다:
              </p>
              <ul>
                <li>타인의 정보 도용</li>
                <li>회사의 운영진, 직원 또는 관계자를 사칭하는 행위</li>
                <li>회사가 게시한 정보의 변경</li>
                <li>
                  회사가 정한 정보 이외의 정보(컴퓨터 프로그램 등) 등의 송신
                  또는 게시
                </li>
                <li>회사와 기타 제3자의 저작권 등 지적 재산권에 대한 침해</li>
                <li>
                  회사 및 기타 제3자의 명예를 손상시키거나 업무를 방해하는 행위
                </li>
                <li>
                  외설 또는 폭력적인 메시지, 화상, 음성, 기타 공서양속에 반하는
                  정보를 서비스에 공개 또는 게시하는 행위
                </li>
              </ul>

              <h2>제6조 (서비스의 제공 및 변경)</h2>
              <p>회사는 회원에게 아래와 같은 서비스를 제공합니다:</p>
              <ul>
                <li>온라인 교육 콘텐츠 제공</li>
                <li>교육 관련 정보 제공</li>
                <li>기타 회사가 정하는 서비스</li>
              </ul>
              <p>
                회사는 서비스의 내용 및 제공 방식을 변경할 수 있으며, 이 경우
                변경 사항을 사전에 회원에게 공지합니다.
              </p>

              <h2>제7조 (서비스의 중단)</h2>
              <p>
                회사는 시스템 등 장치의 보수, 교체, 고장, 통신 두절 등의 사유가
                발생한 경우에는 서비스의 제공을 일시적으로 중단할 수 있습니다.
                사업 종목의 전환, 사업의 포기, 업체 간의 통합 등의 이유로
                서비스를 제공할 수 없게 되는 경우에는 회사는 회원에게 사전
                통지합니다.
              </p>

              <h2>제8조 (면책 조항)</h2>
              <p>
                회사는 천재지변 또는 이에 준하는 불가항력으로 인하여 서비스를
                제공할 수 없는 경우에는 서비스 제공에 관한 책임이 면제됩니다.
                회사는 회원의 귀책 사유로 인한 서비스 이용의 장애에 대하여
                책임을 지지 않습니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 필수2 */}
      <div className="signup2-terms-form2">
        <input
          id="userTermCheck2"
          className="unchecked-checkbox-icon uncheckBox"
          type="checkbox"
          defaultChecked={false}
          onInput={clickCheckBtn}
        />

        <div className="signup2-terms-form2-form">
          <div className="signup2-terms-form2-form-title">
            <div className="signup2-terms-form2-form-title-check essential">
              [필수]
            </div>
            <div className="signup2-terms-form2-form-title-title">
              개인정보 수집 및 이용에 동의합니다.
            </div>
          </div>
          <div className="signup2-terms-form2-form-body">
            <div className="lorem-ipsum-dolor-container1 terms_box">
              <p className="signup2-terms-form2-form-title-title-title">
                <b>비앤브이러닝 개인정보 수집 및 이용 동의서</b>
              </p>
              <h2>1. 수집하는 개인정보 항목</h2>
              <p>필수 항목: 이름, 아이디, 비밀번호, 이메일 주소</p>
              <p>선택 항목: 연락처, 소속 학교, 직위</p>

              <h2>2. 개인정보의 수집 및 이용 목적</h2>
              <ul>
                <li>
                  회원 관리: 회원 가입 의사 확인, 본인 식별 및 인증, 회원 자격
                  유지 및 관리
                </li>
                <li>
                  서비스 제공: 콘텐츠 제공, 맞춤 서비스 제공, 본인 인증, 연령
                  인증
                </li>
                <li>
                  고객 지원: 공지사항 전달, 문의 사항 또는 불만 처리, 분쟁
                  조정을 위한 기록 보존
                </li>
                <li>
                  마케팅 및 광고에의 활용(동의한 경우에 한함): 신규 서비스 개발
                  및 맞춤 서비스 제공, 이벤트 및 광고성 정보 제공 및 참여 기회
                  제공
                </li>
              </ul>

              <h2>3. 개인정보의 보유 및 이용 기간</h2>
              <p>
                회원 탈퇴 시까지: 회원 탈퇴 즉시 모든 개인정보를 파기합니다.
              </p>
              <p>
                법령에 따른 보존: 전자상거래 등에서의 소비자 보호에 관한 법률 등
                관련 법령에 따라 일정 기간 보존해야 하는 경우 해당 기간 동안
                보존합니다.
              </p>

              <h2>4. 동의 거부 권리 및 불이익</h2>
              <p>
                회원님은 개인정보 수집 및 이용에 대한 동의를 거부할 권리가
                있습니다. 다만, 필수 항목에 대한 동의를 거부하실 경우 서비스
                이용이 제한될 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 선택 */}
      <div className="signup2-terms-form2">
        <input
          id="userTermCheck3"
          className="unchecked-checkbox-icon uncheckBox"
          type="checkbox"
          defaultChecked={false}
          onInput={clickCheckBtn}
        />

        <div className="signup2-terms-form2-form">
          <div className="signup2-terms-form2-form-title">
            <div className="signup2-terms-form2-form-title-check2">[선택]</div>
            <div className="signup2-terms-form2-form-title-title">
              마케팅 정보 수신에 동의합니다.
            </div>
          </div>
          <div className="signup2-terms-form2-form-body">
            <div className="lorem-ipsum-dolor-container1 terms_box">
              <p className="signup2-terms-form2-form-title-title-title">
                <b>비앤브이러닝 마케팅 정보 수신 동의서</b>
              </p>
              <p>
                <h2>1. 수집하는 개인정보 항목</h2>
                <p>이메일 주소, 휴대전화 번호</p>

                <h2>2. 마케팅 정보의 수집 및 이용 목적</h2>
                <ul>
                  <li>
                    신규 서비스 및 상품 안내: 새로운 서비스, 교육 프로그램, 상품
                    등에 대한 정보 제공
                  </li>
                  <li>
                    이벤트 및 프로모션 안내: 각종 이벤트, 할인 혜택, 프로모션
                    등의 참여 기회 제공
                  </li>
                  <li>
                    맞춤형 서비스 제공: 회원님의 관심 분야에 따른 맞춤형 콘텐츠
                    및 광고 제공
                  </li>
                </ul>

                <h2>3. 마케팅 정보의 전송 방법</h2>
                <p>이메일, 문자 메시지(SMS/MMS), 앱 푸시 알림</p>

                <h2>4. 개인정보의 보유 및 이용 기간</h2>
                <p>
                  동의일로부터 회원 탈퇴 또는 동의 철회 시까지 보유 및
                  이용합니다.
                </p>

                <h2>5. 동의 거부 권리 및 영향</h2>
                <p>
                  본 동의는 선택 사항이며, 동의하지 않더라도 서비스 이용에는
                  제한이 없습니다. 마케팅 정보 수신 동의 후에도 회원님은
                  언제든지 수신 거부를 할 수 있으며, 수신 거부 시 즉시 관련
                  정보의 제공을 중단합니다.
                </p>

                <h2>6. 수신 동의 철회 방법</h2>
                <ul>
                  <li>이메일: 제공된 이메일 하단의 '수신 거부' 링크 클릭</li>
                  <li>
                    문자 메시지: 수신된 문자 메시지에 기재된 안내에 따라 수신
                    거부 요청
                  </li>
                  <li>
                    고객센터 문의: 플랫폼 내 설정 페이지 또는 고객센터를 통해
                    철회 요청
                  </li>
                </ul>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}