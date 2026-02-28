// ===== Helpers
const qs = (sel) => document.querySelector(sel);

document.addEventListener("DOMContentLoaded", () => {
  sideMenu.hidden = true;
  menuOverlay.hidden = true;
  selfStudyModal.hidden = true;
  burgerBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
});

const burgerBtn = qs("#burgerBtn");
const closeMenuBtn = qs("#closeMenuBtn");
const menuOverlay = qs("#menuOverlay");
const sideMenu = qs("#sideMenu");

const selfStudyBtn = qs("#selfStudyBtn");
const selfStudyModal = qs("#selfStudyModal");
const closeModalBtn = qs("#closeModalBtn");
const modalBackBtn = qs("#modalBackBtn");
const openSelfStudyFromBlock = qs("#openSelfStudyFromBlock");

const miniTestBtn = qs("#miniTestBtn");

// ===== Year
const year = new Date().getFullYear();
qs("#year").textContent = year;
qs("#yearFooter").textContent = year;

// ===== Side menu open/close
function openMenu() {
  sideMenu.hidden = false;
  menuOverlay.hidden = false;
  burgerBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";

  // небольшая анимация “въезда”
  sideMenu.animate(
    [
      { transform: "translateX(16px)", opacity: 0 },
      { transform: "translateX(0)", opacity: 1 },
    ],
    { duration: 170, easing: "ease-out" },
  );
}

function closeMenu() {
  burgerBtn.setAttribute("aria-expanded", "false");

  // анимация “выезда”
  const anim = sideMenu.animate(
    [
      { transform: "translateX(0)", opacity: 1 },
      { transform: "translateX(16px)", opacity: 0 },
    ],
    { duration: 150, easing: "ease-in" },
  );

  anim.onfinish = () => {
    sideMenu.hidden = true;
    menuOverlay.hidden = true;
    document.body.style.overflow = "";
  };
}

burgerBtn.addEventListener("click", openMenu);
closeMenuBtn.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", () => {
  // если модалка открыта — сначала закрываем её, иначе меню
  if (!selfStudyModal.hidden) return closeSelfStudyModal();
  closeMenu();
});

document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-close-menu]");
  if (link) closeMenu();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!selfStudyModal.hidden) return closeSelfStudyModal();
    if (!sideMenu.hidden) return closeMenu();
  }
});

// ===== Modal self-study
function openSelfStudyModal() {
  selfStudyModal.hidden = false;

  // анимация появления
  const card = selfStudyModal.querySelector(".modal__card");
  card.animate(
    [
      { transform: "translateY(10px)", opacity: 0 },
      { transform: "translateY(0)", opacity: 1 },
    ],
    { duration: 170, easing: "ease-out" },
  );
}

function closeSelfStudyModal() {
  const card = selfStudyModal.querySelector(".modal__card");
  const anim = card.animate(
    [
      { transform: "translateY(0)", opacity: 1 },
      { transform: "translateY(10px)", opacity: 0 },
    ],
    { duration: 140, easing: "ease-in" },
  );
  anim.onfinish = () => {
    selfStudyModal.hidden = true;
  };
}

selfStudyBtn.addEventListener("click", () => {
  openSelfStudyModal();
});

openSelfStudyFromBlock.addEventListener("click", () => {
  openSelfStudyModal();
});

closeModalBtn.addEventListener("click", closeSelfStudyModal);
modalBackBtn.addEventListener("click", closeSelfStudyModal);

selfStudyModal.addEventListener("click", (e) => {
  // клик по фону — закрыть
  if (e.target === selfStudyModal) closeSelfStudyModal();
});

// ===== Mini test (пока заглушка)
miniTestBtn.addEventListener("click", () => {
  alert(
    "Мини-тест уровня — в следующей версии 🙂\nПока можно добавить форму/страницу позже.",
  );
});

// ===== Typed text (простая “печатная” анимация)
const typedEl = qs("#typedText");

const phrases = [
  "Говорите и пишите по-русски правильно",
  "Подготовка к ОГЭ/ЕГЭ: спокойно и системно",
  "Русский для иностранцев: грамматика, лексика, культура",
  "Разговорная практика — чтобы заговорить увереннее",
];

let p = 0;
let i = 0;
let deleting = false;

function tick() {
  const current = phrases[p];
  if (!deleting) {
    i++;
    typedEl.textContent = current.slice(0, i);
    if (i === current.length) {
      deleting = true;
      setTimeout(tick, 900);
      return;
    }
  } else {
    i--;
    typedEl.textContent = current.slice(0, i);
    if (i === 0) {
      deleting = false;
      p = (p + 1) % phrases.length;
    }
  }
  setTimeout(tick, deleting ? 35 : 28);
}

tick();
