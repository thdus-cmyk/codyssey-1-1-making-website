# 반응형 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript(Vanilla JS)만으로 구현한 반응형 포트폴리오 웹사이트입니다.  
프레임워크 없이 웹 표준 구조 설계부터 반응형 레이아웃, 이벤트 기반 DOM 제어, 비동기 API 상태 관리, GitHub Pages 배포까지 직접 구현하며 웹 동작 원리를 익혔습니다.

## 배포 URL
- **GitHub Pages**: https://thdus-cmyk.github.io/codyssey-1-1-making-website/

---

## 스크린샷

### 데스크톱 화면

**1. 라이트 모드 — Hero (첫 화면)**
![데스크톱 라이트 모드 1](images/website_lightmode_1.png)

---

**2. 라이트 모드 — About Me & Skills**
![데스크톱 라이트 모드 2](images/website_lightmode_2.png)

---

**3. 라이트 모드 — Projects (GitHub API 연동)**
![데스크톱 라이트 모드 3](images/website_lightmode_3.png)

---

**4. 라이트 모드 — Contact & Footer**
![데스크톱 라이트 모드 4](images/website_lightmode_4.png)

---

**5. 다크 모드 — Hero**
![데스크톱 다크 모드 1](images/website_darkmode_1.png)

### 모바일 화면

| 모바일 라이트 모드 | 모바일 다크 모드 |
| :---: | :---: |
| ![모바일 라이트 모드](images/mobile_light.jpg) | ![모바일 다크 모드](images/mobile_dark.jpg) |

---

## 작업 흐름 및 핵심 구현 내용

<details>
<summary><strong>1. 시맨틱 HTML 태그 사용 이유와 구조 설계 기준</strong></summary>

단순 `<div>` 나열 대신 의미가 드러나는 시맨틱 태그를 사용해 검색 엔진(SEO)과 스크린 리더 등 보조기기가 문서 구조를 정확히 해석하도록 설계했습니다.
- **`<header>` & `<nav>`**: 상단 고정 내비게이션 영역을 분리하고 `aria-label`을 지정해 탐색 맥락을 명확히 했습니다.
- **`<main>` & `<section>`**: 핵심 콘텐츠를 `<main>`으로 감싸고 5개 섹션(`#hero`, `#about`, `#skills`, `#projects`, `#contact`)으로 주제를 구분했습니다.
- **`<article>`**: GitHub API로 생성되는 개별 프로젝트 카드처럼 독립적인 콘텐츠 단위에 적용했습니다.
- **`<footer>` & 폼 접근성**: 하단 부가 링크를 분리하고, 입력 필드마다 `<label for="...">`와 오류 안내 `role="alert"`를 연결했습니다.

</details>

<details>
<summary><strong>2. CSS Flexbox와 Grid의 차이 및 선택 기준</strong></summary>

레이아웃 차원(1차원 vs 2차원)과 정렬 목적에 따라 Flexbox와 Grid를 나누어 적용했습니다.
- **Flexbox (1차원 정렬)**: 헤더 내비게이션, 버튼 그룹, 폼 입력 세로 배치, 카드 내부 상·하단 정렬(`flex-direction: column; justify-content: space-between`)에 사용했습니다.
- **Grid (2차원 격자)**: Skills 카드 목록과 GitHub 프로젝트 카드 목록에 `grid-template-columns: repeat(auto-fit, minmax(..., 1fr))`를 적용해 화면 폭에 맞춰 열 개수가 자연스럽게 조절되도록 했습니다.

</details>

<details>
<summary><strong>3. querySelector DOM 선택과 addEventListener 이벤트 연결 흐름</strong></summary>

스크립트 상단에서 `querySelector`와 `querySelectorAll`로 요소를 선택해 두고, 필요한 이벤트마다 `addEventListener`로 동작을 연결했습니다.
- **`click`**: 다크 모드 토글, 모바일 메뉴 토글, 내비게이션 부드러운 스크롤(`scrollIntoView({ behavior: "smooth" })`), 스크롤 탑 버튼에 연결했습니다.
- **`scroll`**: `window.scrollY` 기준으로 헤더 그림자(`.scrolled`)와 상단 이동 버튼 노출 시점을 제어했습니다.
- **`input` / `submit`**: Contact 폼 제출 시 `event.preventDefault()`로 새로고침을 막고 입력값을 검증했습니다.
- **`IntersectionObserver`**: 섹션이 화면에 `20%`(`threshold: 0.2`) 이상 보일 때 `.is-visible` 클래스를 부여해 등장 모션을 적용했습니다.

</details>

<details>
<summary><strong>4. ES6+ 문법(화살표 함수, 구조분해 할당, 배열 메서드) 활용</strong></summary>

코드 가독성을 높이고 반복 작업을 깔끔하게 처리하기 위해 ES6+ 문법을 사용했습니다.
- **화살표 함수 (`=>`)**: 이벤트 리스너와 타이핑 콜백, 상태 갱신 함수를 간결하게 작성했습니다.
- **구조분해 할당**: GitHub 저장소 객체에서 `name`, `description`, `language`, `stargazers_count: stars`, `html_url: url` 값을 한 번에 꺼내어 사용했습니다.
- **배열 메서드 (`map`, `forEach`)**: `map`으로 저장소 배열을 카드 HTML 문자열로 변환한 뒤 `.join("")`으로 렌더링했고, `forEach`로 다중 요소에 이벤트와 클래스를 일괄 적용했습니다.

</details>

<details>
<summary><strong>5. fetch와 async/await 비동기 처리 및 상태별 UI 표현</strong></summary>

`async/await`와 `try/catch`로 GitHub API 요청을 처리하고 4가지 UI 상태로 나눴습니다.
- **로딩(`loading`)**: 스피너와 `"프로젝트를 불러오는 중..."` 메시지를 먼저 표시합니다.
- **성공(`success`)**: 정상 응답(`response.ok`)일 때 프로젝트 카드 목록을 렌더링합니다.
- **빈 상태(`empty`)**: 저장소 목록이 비어 있으면 안내 문구를 보여줍니다.
- **실패(`error`)**: 네트워크 오류나 `403` 요청 한도 초과 시 에러 안내와 **다시 시도** 버튼을 제공합니다.

</details>

<details>
<summary><strong>6. 이벤트 → 상태 변경 → DOM 업데이트 흐름</strong></summary>

모든 인터랙션을 **이벤트(Event) → 상태 변경(State) → DOM 업데이트(Render)** 순서로 설계했습니다.
1. **이벤트**: 사용자가 `다크 모드` 버튼을 클릭합니다.
2. **상태 변경**: 테마 상태를 `"light"`와 `"dark"` 사이에서 전환하고 `localStorage`에 저장합니다.
3. **DOM 업데이트**: `<html>`의 `data-theme` 속성을 바꿔 CSS 변수를 전환하고 버튼 문구를 갱신합니다.

</details>