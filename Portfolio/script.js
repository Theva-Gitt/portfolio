const buttons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    buttons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    const type = button.dataset.filter;
    projects.forEach(function (project) {
      const show = type === "all" || project.dataset.type === type;
      project.style.display = show ? "" : "none";
    });
  });
});

const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.elements.namedItem("name").value;
const email = form.elements.namedItem("email").value;
const message = form.elements.namedItem("message").value;

    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(message + "\n\nReply to: " + email);

    window.location.href =
      "mailto:thevanathan2530@gmail.com?subject=" + subject + "&body=" + body;

    document.getElementById("form-note").textContent =
      "Opening your email app…";
  });
}

/* ---------- Back to top button ---------- */
const topBtn = document.createElement("button");
topBtn.id = "back-to-top";
topBtn.type = "button";
topBtn.setAttribute("aria-label", "Back to top");
topBtn.textContent = "↑";
document.body.appendChild(topBtn);

window.addEventListener("scroll", function () {
  topBtn.classList.toggle("show", window.scrollY > 300);
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
/* ---------- Dark Glow Theme ---------- */

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-glow");
}

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-glow");

        const isDark = document.body.classList.contains("dark-glow");

        localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    });
}