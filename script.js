const toggle = document.getElementById("themeToggle");
const html = document.documentElement;

toggle.textContent = html.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";

toggle.addEventListener("click", () => {
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  toggle.textContent = next === "dark" ? "☀️" : "🌙";
});

document.querySelectorAll(".bouncy-title").forEach((el) => {
  const text = el.getAttribute("aria-label") || "";
  el.innerHTML = "";
  [...text].forEach((ch, i) => {
    const span = document.createElement("span");
    span.className = ch === " " ? "space" : "letter";
    if (ch === " ") {
      span.style.display = "inline-block";
      span.style.width = "0.35em";
    } else {
      span.textContent = ch;
      span.style.animationDelay = i * 0.08 + "s";
    }
    el.appendChild(span);
  });
});









