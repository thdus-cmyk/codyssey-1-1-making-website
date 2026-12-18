// 1. DOM 요소 선택
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll("#nav-menu a");
const navMenuList = document.querySelector("#nav-menu");
const header = document.querySelector("header");
const scrollTopBtn = document.querySelector("#scroll-top");
const themeToggle = document.querySelector("#theme-toggle");
const revealTargets = document.querySelectorAll("main section");
const typingTarget = document.querySelector("#typing-text");

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formSuccess = document.querySelector("#form-success");

const projectStatus = document.querySelector("#project-status");
const projectList = document.querySelector("#project-list");

// 2. 설정 상수 및 중앙화 STATE 객체
const GITHUB_USERNAME = "thdus-cmyk";
const SCROLL_HEADER_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;
const OBSERVER_THRESHOLD = 0.2;
const THEME_STORAGE_KEY = "portfolio-theme";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STATE = {
  theme: localStorage.getItem(THEME_STORAGE_KEY) || "light",
  menuOpen: false,
  isScrolledHeader: false,
  showScrollTop: false,
  projects: {
    status: "loading",
    message: "프로젝트를 불러오는 중...",
    items: [],
  },
  form: {
    errors: {
      name: "",
      email: "",
      message: "",
    },
    submitted: false,
  },
};

// 3. 테마 상태 변경 & DOM 렌더링 분리
const setThemeState = (nextTheme) => {
  STATE.theme = nextTheme;
  localStorage.setItem(THEME_STORAGE_KEY, STATE.theme);
  renderTheme();
};

const renderTheme = () => {
  document.documentElement.setAttribute("data-theme", STATE.theme);
  if (themeToggle) {
    themeToggle.textContent = STATE.theme === "dark" ? "라이트 모드" : "다크 모드";
  }
};

// 4. 메뉴 상태 변경 & DOM 렌더링 분리
const setMenuState = (nextOpen) => {
  STATE.menuOpen = nextOpen;
  renderMenu();
};

const renderMenu = () => {
  if (!navMenu) return;
  navMenu.classList.toggle("active", STATE.menuOpen);

  if (menuToggle) {
    menuToggle.classList.toggle("open", STATE.menuOpen);
    menuToggle.setAttribute("aria-expanded", String(STATE.menuOpen));
    menuToggle.setAttribute("aria-label", STATE.menuOpen ? "메뉴 닫기" : "메뉴 열기");
  }
};
```[cite: 4]

### 바뀐 내용 (딱 5줄 추가)
* `menuToggle.classList.toggle("open", STATE.menuOpen);` → 메뉴가 열리면 버튼에 `open` 클래스를 붙여 CSS에서 `X` 모양으로 바뀌게 합니다.
* `aria-expanded` / `aria-label` → 스크린 리더 등 접근성용으로 열림/닫힘 상태를 업데이트합니다.

저장(`Ctrl+S`)하고 브라우저에서 `Ctrl+Shift+R`로 새로고침하시면 모바일 화면에서 햄버거바 클릭 시 `X`로 바뀌면서 메뉴가 열리고 닫힙니다!

// 5. 스크롤 상태 변경 & DOM 렌더링 분리
const setScrollState = (scrollY) => {
  const nextScrolled = scrollY >= SCROLL_HEADER_THRESHOLD;
  const nextShowTop = scrollY >= SCROLL_TOP_THRESHOLD;

  const headerChanged = STATE.isScrolledHeader !== nextScrolled;
  const topBtnChanged = STATE.showScrollTop !== nextShowTop;

  STATE.isScrolledHeader = nextScrolled;
  STATE.showScrollTop = nextShowTop;

  if (headerChanged) {
    renderHeaderScroll();
  }
  if (topBtnChanged) {
    renderScrollTop();
  }
};

const renderHeaderScroll = () => {
  if (!header) return;
  header.classList.toggle("scrolled", STATE.isScrolledHeader);
};

const renderScrollTop = () => {
  if (!scrollTopBtn) return;
  scrollTopBtn.classList.toggle("visible", STATE.showScrollTop);
};

// 6. 한 문장 타이핑 후 파란 커서만 깜박이기
const singleTypingText = "꾸준히 배우고 기록하는 성장 과정";

if (typingTarget) {
  let charIndex = 0;

  const typeOnce = () => {
    charIndex += 1;
    typingTarget.textContent = singleTypingText.slice(0, charIndex);

    if (charIndex < singleTypingText.length) {
      setTimeout(typeOnce, 75);
    }
  };

  typeOnce();
}

// 7. 이벤트 연결 (인라인 핸들러 회피 & 이벤트 위임 적용)
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setThemeState(STATE.theme === "dark" ? "light" : "dark");
  });
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    setMenuState(!STATE.menuOpen);
  });
}

// 내비게이션 링크 클릭을 상위 메뉴 컨테이너에 위임해 링크가 늘어나도 한 곳에서 관리
if (navMenuList) {
  navMenuList.addEventListener("click", (event) => {
    const clickedLink = event.target.closest("a");
    if (!clickedLink) return;

    const targetId = clickedLink.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    event.preventDefault();
    targetElement.scrollIntoView({ behavior: "smooth" });
    setMenuState(false);
  });
}

window.addEventListener("scroll", () => {
  setScrollState(window.scrollY);
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 8. 스크롤 애니메이션 (Intersection Observer)
revealTargets.forEach((section) => {
  section.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: OBSERVER_THRESHOLD }
  );

  revealTargets.forEach((section) => {
    observer.observe(section);
  });
} else {
  revealTargets.forEach((section) => {
    section.classList.add("is-visible");
  });
}

// 9. Contact 폼 상태 관리 & 렌더링
const getFieldValidationMessage = (fieldName, rawValue) => {
  const value = (rawValue || "").trim();

  if (fieldName === "name") {
    return value ? "" : "이름을 입력하세요.";
  }
  if (fieldName === "email") {
    if (!value) return "이메일을 입력하세요.";
    return EMAIL_REGEX.test(value) ? "" : "올바른 이메일 형식을 입력하세요.";
  }
  if (fieldName === "message") {
    return value ? "" : "내용을 입력하세요.";
  }
  return "";
};

const renderFormState = () => {
  const { errors, submitted } = STATE.form;

  if (nameError) nameError.textContent = errors.name;
  if (emailError) emailError.textContent = errors.email;
  if (messageError) messageError.textContent = errors.message;

  if (nameInput) nameInput.setAttribute("aria-invalid", errors.name ? "true" : "false");
  if (emailInput) emailInput.setAttribute("aria-invalid", errors.email ? "true" : "false");
  if (messageInput) messageInput.setAttribute("aria-invalid", errors.message ? "true" : "false");

  if (formSuccess) {
    formSuccess.textContent = submitted ? "메시지가 전송되었습니다. 감사합니다!" : "";
  }
};

const validateFieldAndRender = (fieldName, inputEl) => {
  if (!inputEl) return false;
  const errorMsg = getFieldValidationMessage(fieldName, inputEl.value);
  STATE.form.errors[fieldName] = errorMsg;
  STATE.form.submitted = false;
  renderFormState();
  return !errorMsg;
};

if (nameInput) {
  nameInput.addEventListener("input", () => validateFieldAndRender("name", nameInput));
}
if (emailInput) {
  emailInput.addEventListener("input", () => validateFieldAndRender("email", emailInput));
}
if (messageInput) {
  messageInput.addEventListener("input", () => validateFieldAndRender("message", messageInput));
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateFieldAndRender("name", nameInput);
    const isEmailValid = validateFieldAndRender("email", emailInput);
    const isMessageValid = validateFieldAndRender("message", messageInput);

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      STATE.form.submitted = false;
      renderFormState();
      return;
    }

    contactForm.reset();
    STATE.form.errors = { name: "", email: "", message: "" };
    STATE.form.submitted = true;
    renderFormState();
  });
}

// 10. GitHub API 연동: filter -> map 렌더링 파이프라인 & STATE 반영
const setProjectsState = ({ status, message = "", items = STATE.projects.items }) => {
  STATE.projects.status = status;
  STATE.projects.message = message;
  STATE.projects.items = items;
  renderProjects();
};

const renderProjects = () => {
  if (!projectStatus || !projectList) return;

  const { status, message, items } = STATE.projects;

  if (status === "loading") {
    projectList.innerHTML = "";
    projectStatus.innerHTML = `
      <div class="spinner" aria-hidden="true"></div>
      <p>${message || "프로젝트를 불러오는 중..."}</p>
    `;
    return;
  }

  if (status === "error") {
    projectList.innerHTML = "";
    projectStatus.innerHTML = `
      <p>${message || "프로젝트를 불러올 수 없습니다"}</p>
      <button type="button" id="retry-btn">다시 시도</button>
    `;
    const retryBtn = document.querySelector("#retry-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        loadGitHubProjects();
      });
    }
    return;
  }

  if (status === "empty") {
    projectList.innerHTML = "";
    projectStatus.innerHTML = `<p>${message || "표시할 프로젝트가 없습니다"}</p>`;
    return;
  }

  projectStatus.innerHTML = "";

  // 조건별 필터링(filter) 후 카드 마크업 변환(map)
  const filteredRepos = items.filter((repo) => Boolean(repo && repo.name && !repo.fork));

  if (filteredRepos.length === 0) {
    projectList.innerHTML = "";
    projectStatus.innerHTML = `<p>표시할 프로젝트가 없습니다</p>`;
    return;
  }

  const cardMarkupList = filteredRepos.map((repo) => {
    const {
      name,
      description,
      language,
      stargazers_count: stars,
      html_url: url,
    } = repo;

    const safeDescription = description || "설명이 등록되지 않은 저장소입니다.";
    const safeLanguage = language || "기타";

    return `
      <article class="project-card">
        <h3>${name}</h3>
        <p>${safeDescription}</p>
        <div class="project-meta">
          <span>언어: ${safeLanguage}</span>
          <span>★ ${stars}</span>
        </div>
        <a href="${url}" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
      </article>
    `;
  });

  projectList.innerHTML = cardMarkupList.join("");

  const cards = projectList.querySelectorAll(".project-card");
  cards.forEach((card) => {
    card.classList.add("reveal", "is-visible");
  });
};

const loadGitHubProjects = async () => {
  if (!projectStatus || !projectList) return;

  setProjectsState({ status: "loading", message: "프로젝트를 불러오는 중...", items: [] });

  try {
    const endpoint = `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=9`;
    const response = await fetch(endpoint);

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("프로젝트를 불러올 수 없습니다 (API 요청 한도 초과)");
      }
      throw new Error("프로젝트를 불러올 수 없습니다");
    }

    const repos = await response.json();

    if (!Array.isArray(repos) || repos.length === 0) {
      setProjectsState({ status: "empty", message: "표시할 프로젝트가 없습니다", items: [] });
      return;
    }

    setProjectsState({ status: "success", message: "", items: repos });
  } catch (error) {
    const errorMessage =
      error instanceof Error && error.message
        ? error.message
        : "프로젝트를 불러올 수 없습니다";
    setProjectsState({ status: "error", message: errorMessage, items: [] });
  }
};

// 11. 초기 상태 렌더링 & 데이터 로드
renderTheme();
renderMenu();
setScrollState(window.scrollY);
renderFormState();
loadGitHubProjects();