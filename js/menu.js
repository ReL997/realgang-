const nav = document.getElementById("nav"),
  mobileBtn = document.getElementById("mobileBtn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  mobileBtn.setAttribute("aria-expanded", String(open));
  const icon = mobileBtn.querySelector("i");
  icon.classList.toggle("fa-bars", !open);
  icon.classList.toggle("fa-xmark", open);
}
mobileBtn.setAttribute("aria-controls", "nav");
setMenu(false);
mobileBtn.addEventListener("click", () =>
  setMenu(!nav.classList.contains("open")),
);
document.querySelectorAll(".nav-item>a").forEach((link) =>
  link.addEventListener("click", (e) => {
    if (innerWidth <= 900 && link.parentElement.querySelector(".mega")) {
      e.preventDefault();
      link.parentElement.classList.toggle("open");
    }
  }),
);
nav.addEventListener("click", (e) => {
  if (e.target.closest("a") && !e.target.closest(".nav-item>a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    mobileBtn.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".header")) setMenu(false);
});
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach((a) => {
  if (a.getAttribute("href") === current)
    a.setAttribute("aria-current", "page");
});
