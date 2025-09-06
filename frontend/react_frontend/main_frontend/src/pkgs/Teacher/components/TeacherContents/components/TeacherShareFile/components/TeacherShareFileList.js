import { useTeacherShareFileClickNumberHook, useTeacherShareFileClickSetBtnHook, useTeacherShareFileClickShareAndDeleteBtnHook, useTeacherShareGetFileListHook } from "../hooks"

// 이미지 
import clipboard from "../assets/img/Clipboard.png"
import morevert from "../assets/img/more_vert.svg"

export const TeacherShareFileList = ({ classId, computerNumber, setComputerNumber, changeForm, setChangeForm }) => {
  const { materialList, currentNumber, setCurrentNumber, numberList } = useTeacherShareGetFileListHook(classId, computerNumber, setComputerNumber, changeForm)
  const { clickFileNumber } = useTeacherShareFileClickNumberHook(setCurrentNumber)
  const { clickShareAndDeleteBtn } = useTeacherShareFileClickShareAndDeleteBtnHook(computerNumber, setComputerNumber, setChangeForm, setCurrentNumber)
  const { clickSetBtn } = useTeacherShareFileClickSetBtnHook()

  return (
    <>
      <div className="write-right">
        
        <div className="fileshare-container">
          {
            materialList && materialList.length > 0 && 
            materialList.map((material, idx) => {
              return (  
                <div className="fileshare" key = {idx} data-materialid = {material["material_id"]} style = { material["status"] === "비공유" ? { backgroundColor : "#dfd7f2" } : { backgroundColor : "#fff" } }>

                  {/* 제목 토픽 보이는 장소 */}
                  <div className="fileshare-detail">
                    <img className="clipboard-icon" alt="" src={ clipboard } />
                    
                    <div className="fileshare-tb">
                      <b className="subjectlist-goback">{material["material_title"]}</b>
                      <div className="div">{ material["topic_name"] }</div>
                    </div>
                  </div>
                  <img className="more-vert-icon2" alt="" src={morevert} onClick = {clickSetBtn} style = {{ cursor:"pointer" }} />
      
                  {/* 공유 삭제 리스트 */}
                  <div className="fileshare-options-2" style = { { display : "none" }}>
                    <div className="fileshare-option"> 
                      <div className="b shareBtn" style={{ cursor : "pointer" }} onClick = {clickShareAndDeleteBtn} data-materialtype={  material["status"] }>{ material["status"] }</div>
                    </div>
                    {
                      material["material_type"] === "custom" ?
                      <>
                      <div className = "fileshare-option-line"></div>
                      <div className="fileshare-option">
                        <div className="b deleteBtn" style={{ cursor : "pointer" }} onClick = {clickShareAndDeleteBtn}>삭제</div>
                      </div>
                      </>  : <></>
                    }
                  </div>
                </div>  
              )
            })
          }
        </div>

        {/* 리스트 넘버 보이는 장소 */}
        <div className="parent">
          {
            numberList && numberList.length > 0 && 
            numberList.map((number, idx) => {
              if (number === currentNumber) {
                return (
                  <b className="b fileNumber" key = {idx} data-number={number} onClick = {clickFileNumber}>{number}</b>
                )
              } else {
                return (
                  <b className = "b24 fileNumber" key = {idx} data-number={number} onClick = {clickFileNumber}>{number}</b>
                )
              }
            })
          }
        </div>
      </div>

    
    </>
  )
}