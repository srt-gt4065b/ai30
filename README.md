# ai30
ai for beginner

## 하루 5분 AI Lab
30차시 강의실, 후크영상과 실습은 GitHub Pages의 main 브랜치 /docs에서 제공합니다. Settings → Pages → Deploy from a branch에서 main과 /docs를 선택합니다.

수강 코드를 입력하지 않으면 이 브라우저에서 진도를 관리합니다. 다른 기기로 이어가려면 처음부터 동일한 개인 수강 코드를 연결하세요. 게스트 학습과 각 코드의 기록은 따로 보관합니다. 코드가 연결된 탭에서는 장면 통과와 미션 최초 제출 이력을 Firebase Realtime Database에 저장합니다. 미션 초안과 답안은 기기에 보관하며 연결 해제 시 해당 코드의 로컬 기록을 삭제합니다. 연결된 수강 코드를 아는 사람은 그 진도를 확인하고 완료 처리를 할 수 있습니다. 코드는 수강자에게 개별 전달하세요.

### 수강 코드 발급
프로젝트 ai30-eba46의 데이터베이스 쓰기 권한이 있는 관리자가 Google Cloud Shell에서 `python3 ops/issue-code.py`를 한 번 실행할 때마다 새 코드 한 개가 등록됩니다. 학생은 상단 ‘내 진도 연결’에서 코드를 입력합니다. 학생 진도는 Firebase Console의 /ai30/records에서 확인합니다. 코드 사용을 중지하려면 /ai30/access 아래 해당 코드 값을 false로 바꿉니다. 공개 저장소에 발급한 코드나 관리자 자격 증명을 올리지 마세요.
