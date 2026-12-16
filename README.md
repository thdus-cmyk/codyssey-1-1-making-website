# 반응형 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript(Vanilla JS)만으로 구현한 반응형 포트폴리오 웹사이트입니다.  
프레임워크 없이 웹 표준 구조 설계부터 반응형 레이아웃, 이벤트 기반 DOM 제어, 비동기 API 상태 관리, GitHub Pages 배포까지 직접 구현하며 웹 동작 원리를 익혔습니다.

## 배포 URL
- **GitHub Pages**: https://thdus-cmyk.github.io/codyssey-1-1-making-website/

---

## 작업 흐름 및 핵심 구현 내용

### 1. 시맨틱 HTML 태그 사용 이유와 구조 설계 기준
단순 `<div>` 나열 대신 의미가 드러나는 시맨틱 태그를 사용해 **검색 엔진(SEO)과 스크린 리더 등 보조기기가 문서 구조를 정확히 해석**할 수 있도록 설계했습니다.
- **`<header>` & `<nav>`**: 상단 고정 내비게이션 영역을 분리하고 `aria-label`을 지정해 페이지 탐색 맥락을 명확히 했습니다.
- **`<main>` & `<section>`**: 핵심 콘텐츠 영역을 `<main>`으로 감싸고, 역할과 주제가 다른 5개 구역(`#hero`, `#about`, `#skills`, `#projects`, `#contact`)을 독립된 `<section>`으로 나누어 문서 계층을 정리했습니다.
- **`<article>`**: GitHub API로 동적 생성되는 개별 프로젝트 카드처럼 단독으로 재사용 가능한 콘텐츠 단위에 적용했습니다.
- **`<footer>`**: 저작권 정보와 상단 이동·외부 프로필 링크 등 부가 정보를 하단에 분리했습니다.
- **폼 접근성**: 모든 입력 요소에 `<label for="...">`를 1:1로 연결하고, 에러 메시지 영역에 `role="alert"`를 부여해 유효성 검증 피드백을 명확히 전달합니다.

### 2. CSS Flexbox와 Grid의 차이 및 선택 기준
레이아웃의 **차원(1차원 vs 2차원)**과 **배치 목적**에 따라 Flexbox와 Grid를 구분해 적용했습니다.
- **Flexbox (1차원 정렬 — 가로 또는 세로 한 축)**
  - 헤더 내비게이션(`nav`, `.nav-right`), Hero 버튼 그룹(`.hero-actions`), Contact 폼 내부 필드 배치, 카드 내부 상·하단 간격 정렬(`flex-direction: column; justify-content: space-between`)에 사용했습니다.
  - 요소 개수가 유동적이거나 한 줄 안에서 양끝 배치·중앙 정렬이 필요할 때 적합했습니다.
- **Grid (2차원 격자 — 행과 열 동시 제어)**
  - Skills 카드 목록(`.skills-grid`)과 GitHub 프로젝트 카드 목록(`#project-list`)에 `grid-template-columns: repeat(auto-fit, minmax(..., 1fr))`를 적용했습니다.
  - 미디어 쿼리를 과도하게 늘리지 않고도 화면 너비에 맞춰 카드 열 수가 자동으로 1열~다열로 균형 있게 배치되도록 설계했습니다.

### 3. `querySelector` DOM 선택과 `addEventListener` 이벤트 연결 흐름
스크립트 상단에서 필요한 DOM 요소를 `document.querySelector` 및 `querySelectorAll`로 미리 참조해 두고, 사용자 상호작용이 발생하는 지점에 `addEventListener`를 연결해 동작을 분리했습니다.
- **클릭 이벤트 (`click`)**: 다크 모드 토글(`#theme-toggle`), 모바일 햄버거 메뉴(`#menu-toggle`), 내비게이션 앵커 부드러운 스크롤(`scrollIntoView({ behavior: "smooth" })`), 스크롤 탑 버튼(`#scroll-top`)에 연결했습니다.
- **스크롤 이벤트 (`scroll`)**: `window.scrollY` 값을 기준으로 `60px` 이상일 때 헤더에 `.scrolled` 클래스를 토글하고, `300px` 이상일 때 맨 위로 이동 버튼을 노출했습니다.
- **입력·제출 이벤트 (`input`, `submit`)**: Contact 폼 제출 시 `event.preventDefault()`로 기본 새로고침을 막고, 실시간 `input` 이벤트로 각 필드의 유효성 상태를 즉시 검증했습니다.
- **관찰자 기반 트리거 (`IntersectionObserver`)**: 섹션이 뷰포트에 `20%`(`threshold: 0.2`) 이상 들어올 때 `.is-visible` 클래스를 추가해 자연스러운 등장 애니메이션을 구현했습니다.

### 4. ES6+ 문법(화살표 함수, 구조분해 할당, 배열 메서드)의 필요성과 활용
코드의 가독성을 높이고 반복적인 데이터 가공을 선언적으로 처리하기 위해 ES6+ 문법을 적극 활용했습니다.
- **화살표 함수 (`=>`)**: 이벤트 핸들러, `setTimeout` 타이핑 콜백, `applyTheme`·`validateName` 같은 유틸리티 함수를 간결하게 작성하고 `this` 바인딩 혼선을 줄였습니다.
- **구조분해 할당**: GitHub API 응답 객체에서 필요한 속성만 추출할 때 `const { name, description, language, stargazers_count: stars, html_url: url } = repo;` 형태로 꺼내어 코드 중복을 줄였습니다.
- **배열 메서드 (`map`, `forEach`)**:
  - `forEach`: 여러 개의 내비게이션 링크, 섹션 관찰 대상, 동적 생성된 카드 요소에 일괄적으로 이벤트나 클래스를 적용할 때 사용했습니다.
  - `map`: GitHub 저장소 배열(`repos`)을 순회하며 각 데이터 객체를 HTML 카드 문자열 배열로 변환한 뒤 `.join("")`으로 한 번에 렌더링하는 데 활용했습니다.

### 5. `fetch`와 `async/await` 비동기 처리 및 상태별 UI 표현
외부 네트워크 요청은 응답 시간과 실패 가능성이 존재하므로 `async/await`와 `try/catch`로 비동기 흐름을 제어하고, 사용자에게 현재 상태를 명확히 보여주기 위해 **4가지 UI 상태**를 분리했습니다.
- **로딩 상태 (`loading`)**: `fetch` 호출 직전 회전 스피너(`.spinner`)와 `"프로젝트를 불러오는 중..."` 안내를 표시합니다.
- **성공 상태 (`success`)**: `response.ok` 확인 후 JSON 배열을 받아 프로젝트 카드를 렌더링합니다.
- **빈 상태 (`empty`)**: 응답 배열이 비어 있을 경우 `"표시할 프로젝트가 없습니다"` 문구를 출력합니다.
- **실패 상태 (`error`)**: 네트워크 오류나 HTTP 에러(예: `403` API 요청 한도 초과) 발생 시 에러 메시지와 함께 **다시 시도(`#retry-btn`)** 버튼을 렌더링해 재요청할 수 있도록 했습니다.

### 6. 하나의 기능을 완성하는 `이벤트 → 상태 변경 → DOM 업데이트` 흐름
모든 인터랙션을 **사용자 입력(Event) → 데이터/상태 갱신(State) → 화면 반영(Render)**의 단방향 흐름으로 설계했습니다. (예: 다크 모드 전환)
1. **이벤트 발생**: 사용자가 우측 상단의 `다크 모드` 버튼을 클릭(`click`)합니다.
2. **상태 변경**: 현재 테마 변수(`currentTheme`)를 `"light"` ↔ `"dark"`로 전환하고, 새로고침 후에도 유지되도록 `localStorage.setItem("portfolio-theme", theme)`에 저장합니다.
3. **DOM 업데이트**: `applyTheme(theme)` 함수가 `<html>` 태그의 `data-theme` 속성을 변경해 CSS 변수 팔레트를 전환하고, 버튼 텍스트를 `"라이트 모드"` 또는 `"다크 모드"`로 갱신합니다.

---

## 스크린샷

### 데스크톱 화면

#### 라이트 모드 — Hero (첫 화면)
![데스크톱 라이트 모드 1](images/website_lightmode_1.png)

#### 라이트 모드 — About Me & Skills
![데스크톱 라이트 모드 2](images/website_lightmode_2.png)

#### 라이트 모드 — Projects (GitHub API 연동)
![데스크톱 라이트 모드 3](images/website_lightmode_3.png)

#### 라이트 모드 — Contact & Footer
![데스크톱 라이트 모드 4](images/website_lightmode_4.png)

#### 다크 모드 — Hero
![데스크톱 다크 모드 1](images/website_darkmode_1.png)

---

### 모바일 화면

| 모바일 라이트 모드 | 모바일 다크 모드 |
| :---: | :---: |
| ![모바일 라이트 모드](images/mobile_light.jpg) | ![모바일 다크 모드](images/mobile_dark.jpg) |