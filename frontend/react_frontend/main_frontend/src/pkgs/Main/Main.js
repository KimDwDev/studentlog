import "./assets/css/Main.css"
import { MainHeader, MainCourse, MainLifeRecord, MainIntroduce } from "./components"

export const Main = () => {
  return (
    <div className = "mainpage">

      {/* 메인헤더에 해당 */}
      <MainHeader />


      {/* 소개하는 장소 */}
      <div className="mainpage-section">

      {/* 콘텐츠 소개 */}
      <MainCourse />
      
      {/* AI 생기부 */}
      <MainLifeRecord />
      
      {/* 코드싱크 소개 */}
      <MainIntroduce />

      </div>

    </div>
  )
}