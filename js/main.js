// Dark mode
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

function setTheme(theme) {
  root.setAttribute("data-bs-theme", theme);
  localStorage.setItem("theme", theme);
  themeBtn.innerHTML = theme === "dark"
    ? '<i class="bi bi-sun-fill"></i>'
    : '<i class="bi bi-moon-stars-fill"></i>';
}
setTheme(root.getAttribute("data-bs-theme"));
themeBtn.addEventListener("click", () => {
  setTheme(root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
});

// Recipe search and category filter
const searchInput = document.getElementById("recipeSearch");
const items = document.querySelectorAll(".recipe-item:not(.ad-item)");
const adItem = document.querySelector(".ad-item");
const status = document.getElementById("filterStatus");
const noResult = document.getElementById("noResult");
const catButtons = document.querySelectorAll("[data-filter]");

function filterRecipes(word, label) {
  const q = word.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const match = !q || item.dataset.search.includes(q);
    item.classList.toggle("hide", !match);
    if (match) shown++;
  });
  adItem.classList.toggle("hide", Boolean(q));
  noResult.classList.toggle("d-none", shown > 0);
  status.innerHTML = q
    ? `${shown} recipe${shown === 1 ? "" : "s"} for "${label || q}" <button type="button" id="clearFilter">Clear</button>`
    : "";
  const clear = document.getElementById("clearFilter");
  if (clear) clear.addEventListener("click", resetFilter);
}

function resetFilter() {
  searchInput.value = "";
  catButtons.forEach((b) => b.classList.remove("active"));
  filterRecipes("");
}

searchInput.addEventListener("input", () => {
  catButtons.forEach((b) => b.classList.remove("active"));
  filterRecipes(searchInput.value);
});

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const word = btn.dataset.filter;
    catButtons.forEach((b) => b.classList.toggle("active", b === btn && word !== ""));
    searchInput.value = "";
    filterRecipes(word, btn.textContent.trim());
    document.getElementById("recipes").scrollIntoView({ behavior: "smooth" });
  });
});

// Heart button
document.querySelectorAll(".like").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.classList.remove("pop");
    void btn.offsetWidth;
    btn.classList.add("pop");
  });
});

// Newsletter form
const form = document.getElementById("subscribeForm");
const email = document.getElementById("subscribeEmail");
const msg = document.getElementById("subscribeMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (email.checkValidity()) {
    msg.textContent = "Thanks! Your first recipe arrives this Friday.";
    msg.className = "subscribe-msg ok";
    form.reset();
  } else {
    msg.textContent = "Please enter a valid email address.";
    msg.className = "subscribe-msg err";
  }
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Back to top
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 600);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Close the mobile menu after picking a link
document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = bootstrap.Collapse.getInstance("#mainNav");
    if (menu) menu.hide();
  });
});
