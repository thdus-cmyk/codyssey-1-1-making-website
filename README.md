# 반응형 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트입니다.  
레이아웃 구성부터 다크 모드 유지, 폼 입력 검사, GitHub 저장소 연동, GitHub Pages 배포까지 직접 구현하며 웹 동작 흐름을 정리했습니다.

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

## 폴더 구조

```text
codyssey-1-1-making-website/
├── css/
│   └── style.css               # 테마 변수, 반응형 레이아웃, 카드·버튼·애니메이션 스타일
├── images/
│   ├── profile.png             # About 섹션 프로필 이미지
│   ├── website_lightmode_1.png # 데스크톱 라이트 모드 캡처 1
│   ├── website_lightmode_2.png # 데스크톱 라이트 모드 캡처 2
│   ├── website_lightmode_3.png # 데스크톱 라이트 모드 캡처 3
│   ├── website_lightmode_4.png # 데스크톱 라이트 모드 캡처 4
│   ├── website_darkmode_1.png  # 데스크톱 다크 모드 캡처
│   ├── mobile_light.jpg        # 모바일 라이트 모드 캡처
│   └── mobile_dark.jpg         # 모바일 다크 모드 캡처
├── js/
│   └── main.js                 # STATE 관리, 이벤트 연결, filter/map 렌더링, GitHub API 연동
├── index.html                  # 시맨틱 마크업 및 섹션 구조
└── README.md                   # 프로젝트 설명 및 작업 기록
```

---

## 구현한 기능

| 구분 | 내용 |
| :--- | :--- |
| 구조 | Hero · About · Skills · Projects · Contact · Footer 구역 구성 |
| 내비게이션 | 앵커 링크로 구역 이동, 모바일에서는 메뉴 버튼으로 열고 닫기 |
| 스크롤 | 부드러운 스크롤, 맨 위로 버튼(`TOP`), 스크롤 위치에 따른 헤더 스타일 변경 |
| 다크 모드 | CSS 변수 교체 방식, `localStorage`에 저장해 새로고침 후에도 유지 |
| 애니메이션 | 첫 화면 타이핑 모션 및 `IntersectionObserver`로 구역이 화면에 들어올 때 나타남 |
| 폼 | 이름·이메일·내용 빈 칸 및 이메일 형식 검사, 입력란 아래 빨간 경고 문구, 전송 성공 안내 |
| API | GitHub 저장소를 `filter`·`map`으로 가공해 카드로 표시, 로딩·성공·빈 상태·에러(다시 시도 버튼) UI 구현 |
| 반응형 | 모바일 퍼스트로 작성하고 `768px`·`1024px` 브레이크포인트에서 확장 |

---

## 과제 목표 및 설명

<details>
<summary><strong>1. HTML에서 시맨틱 태그를 왜 사용하는지 또한 본인이 어떤 기준으로 구조를 설계했는지 설명할 수 있다.</strong></summary>

`<div>`만 반복하면 구역의 역할을 알기 어렵기 때문에 검색 엔진, 브라우저, 스크린 리더가 문서 구조를 명확히 파악하도록 시맨틱 태그를 사용했습니다.
- `<header>`와 `<nav>`로 상단 로고·탐색 메뉴·테마 버튼을 묶고 `aria-label`을 지정했습니다.
- `<main>` 아래에 `#hero`, `#about`, `#skills`, `#projects`, `#contact`를 `<section>`으로 나누고, 개별 저장소 카드는 `<article>`로 구성했습니다.
- `<footer>`로 하단 링크와 저작권을 분리했고, 폼 입력란에는 `<label for>`와 `role="alert"`를 연결했습니다.

</details>

<details>
<summary><strong>2. CSS에서 Flexbox와 Grid의 차이, 그리고 언제 각각을 선택해야 하는지 설명할 수 있다.</strong></summary>

Flexbox는 가로 또는 세로 한 축(1차원)의 정렬과 간격 배분에 적합하고, Grid는 행과 열(2차원) 격자 형태로 요소를 배치할 때 유리합니다.
- 내비게이션 줄 정렬, 버튼 배치, 카드 내부 상·하단 간격 조절처럼 한 방향 흐름에는 **Flexbox**를 사용했습니다.
- Skills 카드와 Projects 카드처럼 화면 너비에 맞춰 여러 열로 자동 채워야 하는 목록에는 `repeat(auto-fit, minmax(..., 1fr))` **Grid**를 선택했습니다.
- **모바일 퍼스트(`min-width` 미디어 쿼리)와 성능 이점**: 작은 모바일 화면을 기본 스타일로 먼저 정의하면 불필요한 데스크톱 스타일 덮어쓰기를 줄일 수 있고, 큰 화면에서는 필요한 레이아웃 규칙만 `768px`, `1024px`에서 추가 적용해 스타일 계산과 초기 렌더링 부담을 줄일 수 있습니다.

</details>

<details>
<summary><strong>3. querySelector로 DOM을 선택하고, addEventListener로 이벤트를 연결하는 흐름을 설명할 수 있다.</strong></summary>

스크립트 상단에서 `querySelector`와 `querySelectorAll`로 제어할 요소를 먼저 찾고, `addEventListener`로 이벤트를 연결했습니다.
- **인라인 이벤트 회피**: HTML `onclick` 대신 `addEventListener`를 사용해 마크업과 동작 로직을 분리하고 재사용성을 높였습니다.
- **이벤트 위임 및 유지보수성**: 내비게이션 메뉴 컨테이너(`#nav-menu`)에 `click` 리스너를 한 번 연결하고 `event.target.closest("a")`로 대상 링크를 판별해, 메뉴 항목이 추가되어도 리스너를 중복 등록하지 않고 유지보수하기 쉽게 구성했습니다.
- **기타 이벤트 & 관찰자**: `scroll`로 헤더·`TOP` 버튼 상태를 갱신하고, `input`·`submit`으로 폼을 검증하며, `IntersectionObserver`로 섹션이 `20%` 이상 보일 때 `.is-visible`을 적용했습니다.

</details>

<details>
<summary><strong>4. 화살표 함수, 구조분해 할당, 배열 메서드(map / filter)가 왜 필요하고 어떻게 사용하는지 설명할 수 있다.</strong></summary>

코드를 간결하게 유지하고 데이터 배열이나 객체를 깔끔하게 다루기 위해 ES6+ 문법을 활용했습니다.
- 화살표 함수(`=>`)로 콜백과 이벤트 핸들러를 짧게 작성했고, 구조분해 할당으로 GitHub API 객체에서 `name`, `description`, `language`, `stargazers_count`, `html_url` 값을 꺼냈습니다.
- **조건별 필터링(`filter`) 후 변환(`map`)**: `renderProjects()`에서 렌더링 전 `items.filter((repo) => Boolean(repo && repo.name && !repo.fork))`로 표시할 저장소를 먼저 걸러 낸 뒤, 걸러진 배열에 `map`을 적용해 카드 HTML 문자열을 만들고 `.join("")`으로 한 번에 렌더링했습니다.

</details>

<details>
<summary><strong>5. fetch와 async / await로 비동기 데이터를 가져오고, 로딩/성공/실패 상태를 UI로 어떻게 표현했는지 설명할 수 있다.</strong></summary>

네트워크 요청은 지연이나 실패가 발생할 수 있으므로 `async`/`await`와 `try`/`catch`로 감싸고 4가지 화면 상태로 나눴습니다.
- **로딩**: 요청 중 스피너와 `"프로젝트를 불러오는 중..."` 문구를 표시합니다.
- **성공**: 정상 응답(`response.ok`)을 받으면 필터링 및 카드 렌더링을 수행합니다.
- **빈 상태**: 저장소 배열이 비어 있거나 필터 후 항목이 없으면 안내 문구를 보여줍니다.
- **실패**: 오류나 `403` 요청 한도 초과 시 에러 안내와 **다시 시도** 버튼을 제공합니다.

</details>

<details>
<summary><strong>6. "하나의 기능"을 만들기 위해 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되는지 설명할 수 있다. (React의 상태-렌더링 흐름의 기초)</strong></summary>

`STATE` 객체에 앱 상태를 중앙화하고, 상태 변경 함수와 렌더링 함수를 분리해 **이벤트 → 상태 변경 → DOM 업데이트** 흐름을 명확히 했습니다.
- 다크 모드 버튼을 누르면(`click` 이벤트) `setThemeState()`가 `STATE.theme`를 바꾸고 `localStorage`에 저장합니다(상태 변경).
- 이어서 `renderTheme()`가 `<html data-theme>` 속성과 버튼 텍스트를 갱신합니다(DOM 업데이트). 스크롤, 폼 검증, 프로젝트 조회도 각각 변경된 상태 영역에 맞춰 재렌더링 기준을 분리했습니다.

</details>

---

## 상태 → 렌더링 흐름도

```text
[사용자 이벤트 발생]
  ├─ 테마 버튼 click
  ├─ 폼 입력 input / 제출 submit
  ├─ 스크롤 scroll / IntersectionObserver
  └─ 페이지 로드 (GitHub API 요청)
         │
         ▼
   [STATE 중앙 상태 갱신]
  ├─ STATE.theme 전환 & localStorage 저장
  ├─ STATE.form.errors / submitted 갱신
  ├─ STATE.isScrolledHeader / showScrollTop 갱신
  └─ STATE.projects (loading / success / empty / error) 갱신
         │
         ▼
  [분리된 렌더 함수로 DOM 업데이트]
  ├─ renderTheme() -> <html data-theme> & 버튼 문구
  ├─ renderFormState() -> [role="alert"] & 성공 문구
  ├─ renderHeaderScroll() / renderScrollTop() -> 클래스 반영
  └─ renderProjects() -> filter() -> map() 카드 렌더링
```

---

## 상태 → 렌더링 흐름 요약

| 이벤트 | STATE 변경 | 화면 업데이트 | 주요 처리 |
| :--- | :--- | :--- | :--- |
| 테마 버튼 `click` | `STATE.theme` 전환 + `localStorage.setItem` | `<html data-theme>` 변경 → CSS 변수 교체, 버튼 텍스트 변경 | `setThemeState()`, `renderTheme()` |
| 폼 `input` / `submit` | `STATE.form.errors`·`submitted` 판별 | 미입력·형식 오류 시 빨간 안내 문구, 통과 시 전송 완료 문구 | `validateFieldAndRender()`, `renderFormState()` |
| 스크롤 / 뷰포트 진입 | `STATE.isScrolledHeader`·`showScrollTop` 및 교차 확인 | 헤더 `.scrolled`, `TOP` 버튼 `.visible`, 섹션 `.is-visible` | `setScrollState()`, `renderHeaderScroll()`, `renderScrollTop()` |
| GitHub API 요청 | `STATE.projects.status` 전환(`loading`·`success`·`empty`·`error`) | `filter()`·`map()` 카드 목록, 스피너·빈 상태·에러 + 재시도 버튼 | `loadGitHubProjects()`, `setProjectsState()`, `renderProjects()` |