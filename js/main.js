// 1. DOM 요소 선택 (const / let만 사용)
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll("#nav-menu a");
const header = document.querySelector("header");
const scrollTopBtn = document.querySelector("#scroll-top");
const themeToggle = document.querySelector("#theme-toggle");
const revealTargets = document.querySelectorAll("main section");

// 기준값 상수 (README에도 동일 값 기재 권장)
const SCROLL_HEADER_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;
const OBSERVER_THRESHOLD = 0.2;
const THEME_STORAGE_KEY = "portfolio-theme";

// 2. 상태 변수 & 렌더링 함수 (상태 → DOM 업데이트)
let currentTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";

const applyTheme = (theme) => {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);

  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "라이트 모드" : "다크 모드";
  }
};

// 초기 저장된 테마 적용
applyTheme(currentTheme);

// 3. 다크 모드 토글 이벤트
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

// 4. 햄버거 메뉴 토글 이벤트
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// 5. 부드러운 스크롤 (네비게이션 링크 클릭)
navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    event.preventDefault();
    targetElement.scrollIntoView({ behavior: "smooth" });

    // 모바일에서 메뉴가 열려 있다면 닫기
    if (navMenu) {
      navMenu.classList.remove("active");
    }
  });
});

// 6. 스크롤 이벤트 (헤더 배경 변경 + 스크롤 탑 버튼 표시)
const handleScroll = () => {
  const currentScrollY = window.scrollY;

  if (header) {
    header.classList.toggle("scrolled", currentScrollY >= SCROLL_HEADER_THRESHOLD);
  }

  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle("visible", currentScrollY >= SCROLL_TOP_THRESHOLD);
  }
};

window.addEventListener("scroll", handleScroll);
handleScroll();

// 스크롤 탑 버튼 클릭 시 맨 위로 이동
if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 7. 스크롤 애니메이션 (Intersection Observer)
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
// 8. Contact 폼 유효성 검사 (이벤트 → 유효성 상태 → DOM 업데이트)
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formSuccess = document.querySelector("#form-success");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const setFieldError = (inputEl, errorEl, message) => {
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (inputEl) {
    inputEl.setAttribute("aria-invalid", message ? "true" : "false");
  }
};

const validateName = () => {
  if (!nameInput) return false;
  const value = nameInput.value.trim();
  if (!value) {
    setFieldError(nameInput, nameError, "이름을 입력해 주세요.");
    return false;
  }
  setFieldError(nameInput, nameError, "");
  return true;
};

const validateEmail = () => {
  if (!emailInput) return false;
  const value = emailInput.value.trim();
  if (!value) {
    setFieldError(emailInput, emailError, "이메일을 입력해 주세요.");
    return false;
  }
  if (!EMAIL_REGEX.test(value)) {
    setFieldError(emailInput, emailError, "올바른 이메일 형식을 입력해 주세요. (예: name@example.com)");
    return false;
  }
  setFieldError(emailInput, emailError, "");
  return true;
};

const validateMessage = () => {
  if (!messageInput) return false;
  const value = messageInput.value.trim();
  if (!value) {
    setFieldError(messageInput, messageError, "메시지를 입력해 주세요.");
    return false;
  }
  setFieldError(messageInput, messageError, "");
  return true;
};

if (nameInput) {
  nameInput.addEventListener("input", () => {
    validateName();
    if (formSuccess) formSuccess.textContent = "";
  });
}

if (emailInput) {
  emailInput.addEventListener("input", () => {
    validateEmail();
    if (formSuccess) formSuccess.textContent = "";
  });
}

if (messageInput) {
  messageInput.addEventListener("input", () => {
    validateMessage();
    if (formSuccess) formSuccess.textContent = "";
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      if (formSuccess) formSuccess.textContent = "";
      return;
    }

    contactForm.reset();
    setFieldError(nameInput, nameError, "");
    setFieldError(emailInput, emailError, "");
    setFieldError(messageInput, messageError, "");

    if (formSuccess) {
      formSuccess.textContent = "문의가 정상적으로 접수되었습니다. 감사합니다!";
    }
  });
}
// 9. GitHub API 연동 & 상태별 UI 렌더링 (로딩 / 성공 / 에러 / 빈 상태)
const GITHUB_USERNAME = "thdus-cmyk";
const projectStatus = document.querySelector("#project-status");
const projectList = document.querySelector("#project-list");

const renderStatusUI = (state, message = "") => {
  if (!projectStatus || !projectList) return;

  if (state === "loading") {
    projectList.innerHTML = "";
    projectStatus.innerHTML = `
      <div class="spinner" aria-hidden="true"></div>
      <p>${message || "프로젝트를 불러오는 중..."}</p>
    `;
    return;
  }

  if (state === "error") {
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

  if (state === "empty") {
    projectList.innerHTML = "";
    projectStatus.innerHTML = `<p>${message || "표시할 프로젝트가 없습니다"}</p>`;
    return;
  }

  projectStatus.innerHTML = "";
};

const renderProjectCards = (repos) => {
  if (!projectList) return;

  const cardMarkupList = repos.map((repo) => {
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
        <a href="${url}" target="_blank" rel="noopener noreferrer">GitHub에서 보기</a>
      </article>
    `;
  });

  projectList.innerHTML = cardMarkupList.join("");

  const cards = document.querySelectorAll(".project-card");
  cards.forEach((card) => {
    card.classList.add("reveal", "is-visible");
  });
};

const loadGitHubProjects = async () => {
  if (!projectStatus || !projectList) return;

  if (!GITHUB_USERNAME || GITHUB_USERNAME === "YOUR_GITHUB_USERNAME") {
    renderStatusUI("error", "프로젝트를 불러올 수 없습니다 (GitHub 아이디 설정 필요)");
    return;
  }

  renderStatusUI("loading", "프로젝트를 불러오는 중...");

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
      renderStatusUI("empty", "표시할 프로젝트가 없습니다");
      return;
    }

    renderStatusUI("success");
    renderProjectCards(repos);
  } catch (error) {
    const errorMessage =
      error instanceof Error && error.message
        ? error.message
        : "프로젝트를 불러올 수 없습니다";
    renderStatusUI("error", errorMessage);
  }
};

loadGitHubProjects();