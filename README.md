# 반응형 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript만으로 구현한 반응형 포트폴리오 웹사이트입니다. 사용자 이벤트에 따른 상태 변경과 DOM 렌더링 흐름, `localStorage` 상태 유지, GitHub API 비동기 연동 및 상태별 UI 처리를 학습하기 위해 제작했습니다.

## 배포 URL
- GitHub Pages: `https://thdus-cmyk.github.io/codyssey-1-1-making-website/`

## 사용 기술
- **HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 시맨틱 마크업, `<label for>` 연결, 이미지 `alt` 속성
- **CSS3**: CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox 내비게이션, CSS Grid(`auto-fit`, `minmax`) 카드 레이아웃, 모바일 퍼스트 반응형(`768px`, `1024px`), `hover`/`transition`/`box-shadow`
- **JavaScript (ES6+)**: `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`forEach`, `querySelector`/`querySelectorAll`/`addEventListener`/`classList`, `IntersectionObserver`, `localStorage`, `fetch` + `async/await` + `try/catch`

## 주요 기능 및 임의 기준값
- **내비게이션 스타일 변경**: 스크롤 `60px` 이상일 때 헤더에 `.scrolled` 클래스 적용
- **스크롤 탑 버튼**: 스크롤 `300px` 이상일 때 버튼 표시, 클릭 시 최상단 이동
- **다크 모드 & 상태 유지**: 토글 버튼 클릭 시 `[data-theme="dark"]` 전환 및 `localStorage`에 저장해 새로고침 후에도 유지
- **스크롤 애니메이션**: `IntersectionObserver` 임계값 `threshold: 0.2` 설정
- **Contact 폼 유효성 검사**: 이름, 이메일, 메시지 필수값 검사 및 이메일 형식 검증, 필드별 에러 메시지 및 제출 성공 메시지 표시
- **GitHub API 연동**: `https://api.github.com/users/thdus-cmyk/repos` 호출 및 로딩/성공/에러(403 레이트 리밋 포함)/빈 상태 UI 구현

## 스크린샷
- 데스크톱 화면: `![데스크톱 화면](images/desktop.png)`
- 모바일 화면: `![모바일 화면](images/mobile.png)`
- 다크 모드 화면: `![다크 모드 화면](images/dark.png)`# 반응형 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript만으로 구현한 반응형 포트폴리오 웹사이트입니다. 사용자 이벤트에 따른 상태 변경과 DOM 렌더링 흐름, `localStorage` 상태 유지, GitHub API 비동기 연동 및 상태별 UI 처리를 학습하기 위해 제작했습니다.

## 배포 URL
- GitHub Pages: https://thdus-cmyk.github.io/

## 사용 기술
- **HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 시맨틱 마크업, `<label for>` 연결, 이미지 `alt` 속성
- **CSS3**: CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox 내비게이션, CSS Grid(`auto-fit`, `minmax`) 카드 레이아웃, 모바일 퍼스트 반응형(`768px`, `1024px`), `hover`/`transition`/`box-shadow`
- **JavaScript (ES6+)**: `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`forEach`, `querySelector`/`querySelectorAll`/`addEventListener`/`classList`, `IntersectionObserver`, `localStorage`, `fetch` + `async/await` + `try/catch`

## 주요 기능 및 설정 기준값
- **내비게이션 스타일 변경**: 스크롤 `60px` 이상일 때 헤더에 `.scrolled` 클래스 적용
- **스크롤 탑 버튼**: 스크롤 `300px` 이상일 때 버튼 표시, 클릭 시 최상단 이동
- **다크 모드 & 상태 유지**: 토글 버튼 클릭 시 `[data-theme="dark"]` 전환 및 `localStorage`에 저장해 새로고침 후에도 유지
- **스크롤 애니메이션**: `IntersectionObserver` 임계값 `threshold: 0.2` 설정
- **Contact 폼 유효성 검사**: 이름, 이메일, 메시지 필수값 검사 및 이메일 형식 검증, 필드별 에러 메시지 및 제출 성공 메시지 표시
- **GitHub API 연동**: `https://api.github.com/users/thdus-cmyk/repos` 호출 및 로딩/성공/에러(403 레이트 리밋 포함)/빈 상태 UI 구현

## 스크린샷

### 데스크톱 화면
| 라이트 모드 (상단 · Hero & About) | 라이트 모드 (중단 · Skills & Projects) |
| :---: | :---: |
| ![데스크톱 라이트 모드 1](images/webstie_lightmode_1.png) | ![데스크톱 라이트 모드 2](images/webstie_lightmode_2.png) |

| 라이트 모드 (하