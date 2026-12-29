// Language: ?lang=en in the link wins, then the visitor's last choice, then German.
const root = document.documentElement;
const buttons = document.querySelectorAll(".lang button");

function setLanguage(lang) {
  root.lang = lang;
  buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  const title = document.querySelector("title");
  title.textContent = title.dataset[lang];
}

function savedLanguage() {
  try { return localStorage.getItem("lang"); } catch { return null; }
}

const wanted = new URLSearchParams(location.search).get("lang") || savedLanguage();
setLanguage(wanted === "en" ? "en" : "de");

buttons.forEach(b => b.addEventListener("click", () => {
  setLanguage(b.dataset.lang);
  try { localStorage.setItem("lang", b.dataset.lang); } catch { /* private mode */ }
}));

// Mark the section being read in the navigation.
const links = [...document.querySelectorAll('.top nav a[href^="#"]')];
const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    links.forEach(a => {
      if (a.hash === "#" + e.target.id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60% 0px" });
links.forEach(a => {
  const section = document.querySelector(a.hash);
  if (section) observer.observe(section);
});
// Back at the intro or skills, no section is marked.
document.querySelectorAll(".intro, .skills").forEach(el => observer.observe(el));
