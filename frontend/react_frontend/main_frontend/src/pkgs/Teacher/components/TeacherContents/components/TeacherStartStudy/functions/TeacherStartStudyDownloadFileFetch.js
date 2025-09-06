

export const TeacherStartStudyDownloadFileFetch = async (url, datas) => {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "X-Requested-With": "XMLHttpRequest",
      },
      body: JSON.stringify(datas),
    });
  
    if (!response.ok) {
      if (response.status === 400) {
        alert("클라이언트에서 보낸 폼에 문제가 있습니다.");
        throw new Error("클라이언트에서 보낸 폼에 문제가 있습니다");
      } else {
        alert("오류가 발생했습니다.");
        throw new Error(`오류가 발생했습니다 에러내용: ${response.status}`);
      }
    }

    const blob = await response.blob();

    // Blob을 사용하여 URL을 생성
    const urlBlob = window.URL.createObjectURL(blob);
    
    let fileName = "downloaded_file.pdf"; // 기본 파일 이름

    // 다운로드를 트리거하는 링크 생성
    const link = document.createElement('a');
    link.href = urlBlob;

    // 추출된 파일 이름을 다운로드 속성에 설정
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click(); // 파일 다운로드 트리거
    document.body.removeChild(link); // 다운로드 후 링크 제거

  } catch (err) {
    throw err;
  }
};