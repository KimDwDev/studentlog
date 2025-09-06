import { useTeacherNavbarGoUrlBtnHook, useTeacherNavbarGoClassroomListUrlHook } from "../hooks"

// 이미지
import home from "../assets/img/home.svg"
import bar4bars from "../assets/img/bar_chart_4_bars.svg"
import clearAll from "../assets/img/clear_all.svg"
import noteAdd from "../assets/img/note_add.svg"

export const TeacherNavbarMenu = () => {
  const { clickMainMenu } = useTeacherNavbarGoUrlBtnHook()
  const { cliclGoUrlNavbarBtn } = useTeacherNavbarGoClassroomListUrlHook()
  
  return (
    <>
      <div className="subjectmanage-nav-menuframe">

        {/* 메뉴글이 보이는 장소 */}
        <div className="subjectmanage-nav-title">
            <b className="c">메뉴</b>
        </div>

        <div className="subjectmanage-nav-menus">
          
          {/* 메인 화면으로 갈 수 있게 만든 장소 */}
          <div className="subjectmanage-nav-menu">
            <img className="home-icon" alt="" src={ home } />
              
            <div className="subjectmanage-nav-menu-title">
                <b id="mainNavbarHome" className="c subjectmanageGoMainMenu" onClick={clickMainMenu}>메인화면으로</b>
            </div>
          </div>
          
          {/* 대시보드 */}
          <div className="subjectmanage-nav-menu">
            <img className="bar-chart-4-bars-icon" alt="" src={ bar4bars } />
            
            <div className="subjectmanage-nav-menu-title">
              <b className="c">대시보드</b>
            </div>
          </div>

          {/* 라인 */}
          {/* <div className="subjectmanage-nav-menus-child">
          </div> */}

          {/* 수업 관리 */}
          <div className="subjectmanage-nav-menu2">
            <img className="home-icon" alt="" src={ clearAll } />
            
            <div className="subjectmanage-nav-menu-title">
              <b id="teacherNavbarClassListBtn" className="c classroomListBtn" onClick = {cliclGoUrlNavbarBtn}>수업 관리</b>
            </div>
          </div>

          {/* 수업 만들기 */}
          <div className="subjectmanage-nav-menu2">
            <img className="home-icon" alt="" src={ noteAdd } />
            
            <div className="subjectmanage-nav-menu-title">
              <b id="teacherNavbarClassMakeBtn" className="c classroomMakeBtn" onClick = {cliclGoUrlNavbarBtn}>수업 만들기</b>
            </div>
          </div>

        </div>

      </div>
    </>
  )
}