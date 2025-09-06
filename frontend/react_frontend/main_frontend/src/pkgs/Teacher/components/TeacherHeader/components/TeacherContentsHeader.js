import { useTeacherHeaderGetClassIdHook, useTeacherHeaderGetClassNameHook } from "../hooks"

export const TeacherContentsHeader = ({ computerNumber, setComputerNumber }) => {
  const { classId } = useTeacherHeaderGetClassIdHook()
  const { className } = useTeacherHeaderGetClassNameHook(classId, computerNumber, setComputerNumber)

  return (
    <div className="subjectmanage-main-top-top-nam">
      {className}
    </div>
  )
}