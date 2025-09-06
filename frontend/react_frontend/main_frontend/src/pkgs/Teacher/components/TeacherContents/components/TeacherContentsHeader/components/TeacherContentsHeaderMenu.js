import { useTeacherContentsHeaderClickColorBtnHook } from "../hooks"


export const TeacherContentsHeaderMenu = ({ classId, urlType }) => {
  const { clickMenuBtn, colorList } = useTeacherContentsHeaderClickColorBtnHook(classId, urlType)

  return (
    <div className="tutorspace-menus">
      <div className="tutorspace-menu1" style = {colorList[0] ? { color : "#eaeaea" } : {}} >
        <div className="tutorspace-menu-item" style = { colorList[0] ? { backgroundColor : "#977bd7" } : { backgroundColor : "#dfd7f2" } }>
        <b className="e teacherContentsMenu 1" onClick = {clickMenuBtn}>커리큘럼</b></div>
      </div>
      <div className="tutorspace-menu1" style = {colorList[1] ? { color : "#eaeaea" } : {}}>
        <div className="tutorspace-menu-item" style = { colorList[1] ? { backgroundColor : "#977bd7" } : { backgroundColor : "#dfd7f2" } } >
        <b className="ea teacherContentsMenu 2" onClick = {clickMenuBtn}>공지사항</b></div>
      </div>
      <div className="tutorspace-menu1" style = {colorList[2] ? { color : "#eaeaea" } : {}}>
        <div className="tutorspace-menu-item" style = { colorList[2] ? { backgroundColor : "#977bd7" } : { backgroundColor : "#dfd7f2" } }>
        <b className="eb teacherContentsMenu 3" onClick = {clickMenuBtn}>학생</b></div>
      </div>
      <div className="tutorspace-menu1" style = {colorList[3] ? { color : "#eaeaea" } : {}}>
        <div className="tutorspace-menu-item" style = { colorList[3] ? { backgroundColor : "#977bd7" } : { backgroundColor : "#dfd7f2" } }>
        <b className="ec teacherContentsMenu 4" onClick = {clickMenuBtn}>보조자료</b></div>
      </div>
      <div className="tutorspace-menu1" style = {colorList[4] ? { color : "#eaeaea" } : {}}>
        <div className="tutorspace-menu-item" style = { colorList[4] ? { backgroundColor : "#977bd7" } : { backgroundColor : "#dfd7f2" } }>
        <b className="ed teacherContentsMenu 5" onClick = {clickMenuBtn}>수업구성 &gt;</b></div>
      </div>
    </div>
  )
}