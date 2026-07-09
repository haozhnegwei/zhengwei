const PROFILE = {
  name: "ZHENGWEI WORKS",
  email: "your-email@example.com",
  instagram: "your_instagram",
  instagramUrl: "https://instagram.com/your_instagram",
  wechat: "your_wechat",
  heroEN: `
    Welcome to my creative space<br><br>
    A selected gallery of product rendering, scene building and commercial visual work.<br>
    The images below are grouped by visual atmosphere and presentation style.
  `,
  heroZH: `
    欢迎来到我的作品集<br><br>
    这里展示的是产品渲染、场景搭建与商业视觉作品。<br>
    下方图片已按画面氛围和展示类型进行分类。
  `
};

const contactDrawer = document.getElementById("contactDrawer");
const heroTitle = document.getElementById("heroTitle");
const heroText = document.getElementById("heroText");
const projectGrid = document.getElementById("projectGrid");
const mailLink = document.getElementById("mailLink");
const mailText = document.getElementById("mailText");
const instagramLink = document.getElementById("instagramLink");
const instagramText = document.getElementById("instagramText");
const wechatText = document.getElementById("wechatText");

function applyProfile() {
  document.title = `${PROFILE.name} Portfolio`;
  heroTitle.textContent = PROFILE.name;
  mailLink.href = `mailto:${PROFILE.email}`;
  mailText.textContent = PROFILE.email;
  instagramLink.href = PROFILE.instagramUrl;
  instagramText.textContent = PROFILE.instagram;
  wechatText.textContent = PROFILE.wechat;
}

function setLang(lang) {
  heroText.innerHTML = lang === "zh" ? PROFILE.heroZH : PROFILE.heroEN;
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === lang);
  });
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
}

function renderProjects() {
  projectGrid.innerHTML = CATEGORIES.map((project) => `
    <a class="card" href="detail.html?category=${project.slug}" aria-label="${project.title}">
      <img
        src="${project.cover}"
        alt="${project.title}"
        onerror="this.onerror=null;this.src='assets/placeholders/project-01.svg';"
      />
      <span class="card-overlay">
        <span class="card-title">${project.title}<small>${project.items.length} WORKS</small></span>
      </span>
    </a>
  `).join("");
}

function openDrawer() {
  contactDrawer.classList.add("is-active");
}

function closeDrawer() {
  contactDrawer.classList.remove("is-active");
}

document.querySelector("[data-open-contact]").addEventListener("click", openDrawer);
document.querySelector("[data-close-contact]").addEventListener("click", closeDrawer);

document.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open-contact]");
  if (!contactDrawer.contains(event.target) && !openButton) {
    closeDrawer();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDrawer();
});

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.lang));
});

applyProfile();
renderProjects();
setLang("en");
