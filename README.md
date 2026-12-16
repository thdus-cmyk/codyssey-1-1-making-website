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
│   └── main.js                 # 테마 전환, 타이핑 모션, 폼 검증, GitHub API 연동 로직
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
| API | GitHub 저장소를 카드로 표시, 로딩·성공·빈 상태·에러(다시 시도 버튼) UI 구현 |
| 반응형 | 모바일 퍼스트로 작성하고 `768px`·`1024px` 브레이크포인트에서 확장 |

---

## 과제 목표

- HTML에서 시맨틱 태그를 왜 사용하는지 또한 본인이 어떤 기준으로 구조를 설계했는지 설명할 수 있다.
- CSS에서 Flexbox와 Grid의 차이, 그리고 언제 각각을 선택해야 하는지 설명할 수 있다.
- `querySelector`로 DOM을 선택하고, `addEventListener`로 이벤트를 연결하는 흐름을 설명할 수 있다.
- 화살표 함수, 구조분해 할당, 배열 메서드(`map`/`filter`)가 왜 필요하고 어떻게 사용하는지 설명할 수 있다.
- `fetch`와 `async`/`await`로 비동기 데이터를 가져오고, 로딩/성공/실패 상태를 UI로 어떻게 표현했는지 설명할 수 있다.
- "하나의 기능"을 만들기 위해 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되는지 설명할 수 있다. (React의 상태-렌더링 흐름의 기초)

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
   [상태 변경 / 데이터 처리]
  ├─ theme 상태 전환 & localStorage 저장
  ├─ 입력값 검증 상태 판별
  ├─ 스크롤 위치 / 진입 상태 갱신
  └─ loading / success / empty / error 상태 전환
         │
         ▼
    [DOM 업데이트]
  ├─ <html data-theme> 변경 & 버튼 문구 갱신
  ├─ [role="alert"] 경고 문구 또는 성공 문구 표시
  ├─ .scrolled / .visible / .is-visible 클래스 반영
  └─ #project-status 및 #project-list 카드 렌더링
```

---

## 상태 → 렌더링 흐름 요약

| 이벤트 | 상태 변경 | 화면 업데이트 | 주요 처리 |
| :--- | :--- | :--- | :--- |
| 테마 버튼 `click` | `currentTheme` 값 전환 + `localStorage.setItem` | `<html data-theme>` 변경 → CSS 변수 교체, 버튼 텍스트 변경 | `applyTheme()` |
| 폼 `input` / `submit` | 이름·이메일·내용 유효성 상태 판별 | 미입력·형식 오류 시 빨간 안내 문구, 통과 시 전송 완료 문구 | `validateName()`, `validateEmail()`, `validateMessage()` |
| 스크롤 / 뷰포트 진입 | 스크롤 높이(`scrollY`) 및 교차 여부 확인 | 헤더 `.scrolled`, `TOP` 버튼 `.visible`, 섹션 `.is-visible` | `handleScroll()`, `IntersectionObserver` |
| GitHub API 요청 | `loading` → `success` / `empty` / `error` 상태 전환 | 스피너·문구, 저장소 카드 목록, 빈 목록 안내, 에러 + 재시도 버튼 | `loadGitHubProjects()`, `renderStatusUI()`, `renderProjectCards()` |