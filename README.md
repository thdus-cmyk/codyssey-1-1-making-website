# 반응형 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트입니다.  
레이아웃 구성부터 다크 모드 유지, 폼 입력 검사, GitHub 저장소 연동, GitHub Pages 배포까지 직접 구현하며 웹이 동작하는 흐름을 정리했습니다.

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

- **반응형 헤더 & 내비게이션**: 모바일에서는 메뉴 버튼으로 펼치고 닫을 수 있으며, 데스크톱에서는 가로 메뉴와 맨 오른쪽 끝 다크 모드 버튼이 한 줄로 정렬됩니다.
- **첫 화면(Hero) & 타이핑 모션**: 첫 화면을 시원하게 채우고, 문장이 한 글자씩 입력된 뒤 파란 커서가 깜박이도록 구성했습니다.
- **About & Skills**: 현재 학습 과정과 전공 소개, 그리고 웹·개발 도구를 한눈에 볼 수 있는 카드 레이아웃을 담았습니다.
- **다크 모드 & 새로고침 유지**: `localStorage`에 선택한 테마를 저장해 페이지를 새로고침해도 라이트/다크 상태가 그대로 유지됩니다.
- **스크롤 인터랙션 & 등장 모션**: 스크롤 위치에 따라 헤더 그림자와 상단 이동(`TOP`) 버튼이 나타나며, `IntersectionObserver`로 각 섹션이 화면에 들어올 때 부드럽게 나타납니다.
- **Contact 폼 입력 검사**: 이름, 이메일, 내용을 비우거나 이메일 형식이 맞지 않으면 입력란 아래에 빨간 안내 문구가 표시되고, 모두 올바르면 전송 완료 메시지가 나타납니다.
- **GitHub 저장소 연동 (`Projects`)**: GitHub API로 저장소 목록을 불러오면서 **로딩 중 / 불러오기 성공 / 목록 없음 / 오류(다시 시도 버튼)** 상태를 각각 화면에 보여줍니다.

---

## 내가 작업하며 정리한 핵심 포인트

<details>
<summary><strong>1. 왜 시맨틱 태그를 썼고, 어떤 기준으로 구조를 나눴나요?</strong></summary>

모든 영역을 `<div>`로만 감싸면 "여기가 머리말인지, 본문인지, 카드인지"를 사람도 코드도 구분하기 어렵습니다. 의미가 분명한 태그를 쓰면 검색 엔진이나 화면 읽기 도구가 페이지 구조를 훨씬 쉽게 파악할 수 있습니다.
- **`<header>` / `<nav>`**: 상단 로고와 이동 메뉴, 테마 버튼을 묶었습니다.
- **`<main>` / `<section>`**: 중심 내용을 `<main>` 안에 두고, 주제별로 `#hero`, `#about`, `#skills`, `#projects`, `#contact` 섹션을 나누었습니다.
- **`<article>`**: 저장소 카드처럼 독립적으로 하나의 정보를 담는 단위에 사용했습니다.
- **`<footer>` / `<label>`**: 하단 마무리 영역을 분리했고, 입력창마다 `<label for>`와 경고 문구(`role="alert"`)를 연결해 입력 대상을 명확히 했습니다.

</details>

<details>
<summary><strong>2. Flexbox와 Grid는 어떻게 다르고, 언제 골라 썼나요?</strong></summary>

한 줄이나 한 열 방향으로 요소를 가지런히 맞추는 데는 **Flexbox**가 편하고, 가로와 세로가 함께 있는 격자 형태로 카드를 배치할 때는 **Grid**가 잘 맞습니다.
- **Flexbox를 쓴 곳**: 내비게이션 가로 정렬, Hero 버튼 나란히 두기, 카드 안쪽 위·아래 간격 맞추기처럼 **한 방향 흐름**을 잡을 때 썼습니다.
- **Grid를 쓴 곳**: Skills 카드와 Projects 카드처럼 화면 너비에 따라 여러 칸으로 자연스럽게 채워야 하는 **2차원 카드 목록**에 `repeat(auto-fit, minmax(..., 1fr))` 형태로 적용했습니다.

</details>

<details>
<summary><strong>3. querySelector와 addEventListener로는 어떻게 동작을 연결했나요?</strong></summary>

먼저 `querySelector`나 `querySelectorAll`로 조작할 HTML 요소를 찾아 변수에 담아 둔 뒤, 각 요소에 `addEventListener`를 붙여 "언제 어떤 일이 일어날지"를 연결했습니다.
- **클릭(`click`)**: 메뉴 열기/닫기, 다크 모드 전환, 섹션 이동, 맨 위로 올라가기 버튼에 연결했습니다.
- **스크롤(`scroll`)**: 현재 스크롤 높이를 확인해 헤더 스타일과 `TOP` 버튼 표시 여부를 바꿨습니다.
- **입력/제출(`input`, `submit`)**: 글자를 입력할 때마다 빈칸이나 이메일 형식을 검사하고, 제출 시 기본 새로고침을 막은 뒤 결과를 보여줬습니다.
- **화면 진입(`IntersectionObserver`)**: 섹션이 화면에 일정 비율(`threshold: 0.2`) 이상 보일 때 보이도록 클래스를 붙였습니다.

</details>

<details>
<summary><strong>4. 화살표 함수, 구조분해 할당, 배열 메서드는 왜 썼나요?</strong></summary>

반복되는 코드를 줄이고 데이터를 읽기 쉽게 다루기 위해 ES6+ 문법을 활용했습니다.
- **화살표 함수 (`=>`)**: 콜백 함수와 이벤트 처리 함수를 짧고 직관적으로 적기 위해 사용했습니다.
- **구조분해 할당**: GitHub API에서 받아온 저장소 객체에서 `name`, `description`, `language`, `stargazers_count`, `html_url`처럼 필요한 값만 콕 집어 꺼내 쓰기 편했습니다.
- **배열 메서드 (`map`, `forEach`)**: 여러 요소에 같은 동작을 적용할 때는 `forEach`를, 저장소 데이터 배열을 카드 HTML 묶음으로 바꿀 때는 `map`과 `join("")`을 함께 사용했습니다.

</details>

<details>
<summary><strong>5. fetch와 async/await로 데이터를 가져올 때 상태는 어떻게 나눴나요?</strong></summary>

외부 서버에서 데이터를 받아올 때는 인터넷 상태나 요청 제한 때문에 시간이 걸리거나 실패할 수 있습니다. 그래서 `async/await`와 `try/catch`로 감싸고, 상황에 따라 화면을 네 가지로 나눴습니다.
- **로딩**: 데이터를 받아오는 동안 스피너와 `"프로젝트를 불러오는 중..."`을 보여줍니다.
- **성공**: 응답이 정상이면 저장소 카드를 화면에 그립니다.
- **빈 상태**: 보여줄 저장소가 없으면 안내 문구를 띄웁니다.
- **실패**: 오류가 나거나 요청 한도를 넘기면 에러 문구와 함께 **다시 시도** 버튼을 눌러 다시 요청할 수 있게 했습니다.

</details>

<details>
<summary><strong>6. 이벤트 → 상태 변경 → DOM 업데이트는 어떻게 이어지나요?</strong></summary>

기능 하나가 움직이는 과정을 **이벤트 발생 → 상태 값 바뀜 → 화면 반영** 순서로 맞추면 코드 흐름을 추적하기 쉬워집니다. 다크 모드를 예로 들면 다음과 같습니다.
1. **이벤트**: `다크 모드` 버튼을 클릭합니다.
2. **상태 변경**: 현재 테마 상태를 `"light"`에서 `"dark"`로 바꾸고 `localStorage`에도 기록합니다.
3. **DOM 업데이트**: `<html>`의 `data-theme` 값을 바꿔 CSS 색상을 전환하고, 버튼 글자도 `"라이트 모드"`로 바꿉니다.

</details>