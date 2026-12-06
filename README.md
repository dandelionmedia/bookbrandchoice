# 작가의 창 브랜드 로고 투표 페이지

출판사 「작가의 창」(WRITER'S WINDOW) 브랜드 로고 후보 10종을 보여주고, 교육생이 1인 1회 투표하는 반응형 웹페이지입니다.
GitHub Pages에 올리고, 투표 저장은 구글 스프레드시트 + Apps Script(무료)로 합니다.

## 폴더 구성

```
index.html            ← 투표 페이지 (GitHub에 올림)
logos/logo-01~10.webp ← 로고 이미지 (GitHub에 올림)
apps-script/Code.gs   ← 구글 Apps Script에 붙여넣을 서버 코드 (GitHub에 안 올려도 됨)
README.md             ← 이 안내문
```

## 1단계 — 투표 서버 만들기 (구글 스프레드시트, 약 5분)

1. 구글 드라이브에서 **새 스프레드시트**를 만들고 이름을 `작가의 창 로고 투표`로 정합니다.
2. 메뉴 **확장 프로그램 → Apps Script**를 엽니다.
3. 기존 코드를 모두 지우고 `apps-script/Code.gs` 내용을 통째로 붙여넣습니다.
4. 맨 위 `ADMIN_KEY = '여기에-강사-비밀번호'`를 나만 아는 비밀번호로 바꾸고 저장(💾)합니다.
5. 오른쪽 위 **배포 → 새 배포** → 톱니바퀴에서 **웹 앱** 선택
   - 실행 사용자: **나**
   - 액세스 권한이 있는 사용자: **모든 사용자**
6. **배포**를 누르고 권한 승인(구글 계정 선택 → 고급 → 안전하지 않은 페이지로 이동 → 허용)을 마칩니다.
7. 나오는 **웹 앱 URL**(`https://script.google.com/macros/s/…/exec`)을 복사합니다.

## 2단계 — 페이지에 서버 주소 넣기

`index.html`을 메모장이나 VS Code로 열고 아래 줄을 찾아 따옴표 안에 1단계 URL을 붙여넣습니다.

```js
const API_URL='https://script.google.com/macros/s/……/exec';
```

## 3단계 — GitHub Pages에 올리기

1. GitHub에서 **New repository** → 이름 예: `writers-window-vote` → **Public** → Create.
2. **Add file → Upload files**로 `index.html`과 `logos` 폴더를 통째로 끌어다 놓고 **Commit changes**.
3. **Settings → Pages** → Source: `Deploy from a branch`, Branch: `main` / `(root)` → **Save**.
4. 1~2분 뒤 `https://계정이름.github.io/writers-window-vote/` 주소로 접속됩니다. 이 주소를 교육생에게 공유하세요.

## 사용 방법

- **교육생:** 주소로 들어가 로고를 눌러 크게 보고 설명을 읽은 뒤, 이름을 적고 투표합니다. 결과는 투표 후에 열리고 5초마다 실시간으로 바뀝니다.
- **강사(실시간 결과 화면):** 주소 뒤에 `?admin=비밀번호`를 붙여 열면 투표 전에도 결과가 보이고 **결과 초기화** 버튼이 나타납니다.
  예) `https://계정이름.github.io/writers-window-vote/?admin=비밀번호`
- **투표 명단 확인:** 구글 스프레드시트의 `투표` 시트에 시간·후보 번호·이름이 실시간으로 쌓입니다.

## 1인 1표는 이렇게 막습니다

- 같은 기기(브라우저)에서는 두 번 투표할 수 없습니다.
- 같은 이름(띄어쓰기·대소문자 무시)으로는 두 번 투표할 수 없습니다.
- 다른 기기에서 다른 이름을 쓰면 막을 수 없으니, 수업 후 스프레드시트 명단을 한 번 확인해 주세요.

## Code.gs를 고친 뒤에는

Apps Script에서 **배포 → 배포 관리 → 연필(수정) → 버전: 새 버전 → 배포**를 해야 반영됩니다. (URL은 그대로 유지됩니다.)
