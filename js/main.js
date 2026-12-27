// Toggle the heart on recipe cards
document.querySelectorAll(".like").forEach((btn) => {
  btn.addEventListener("click", () => btn.classList.toggle("liked"));
});

// Close the mobile menu after picking a link
document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = bootstrap.Collapse.getInstance("#mainNav");
    if (menu) menu.hide();
  });
});
