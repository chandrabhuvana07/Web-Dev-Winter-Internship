// ---------- 1. Dark / light mode ----------
const themeButton = document.getElementById("theme-toggle");

function applyTheme(mode) {
  document.body.classList.toggle("dark", mode === "dark");
  themeButton.textContent = mode === "dark" ? "Light mode" : "Dark mode";
}

let savedTheme = "light";
try { savedTheme = localStorage.getItem("theme") || "light"; } catch (e) { /* storage blocked */ }
applyTheme(savedTheme);

themeButton.addEventListener("click", function () {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
});

// ---------- 2. Contact form check ----------
const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const successMessage = document.getElementById("form-success");

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  successMessage.textContent = "";
  const email = emailInput.value.trim();

  if (email === "") {
    emailError.textContent = "Please enter your email address.";
    emailInput.classList.add("invalid");
  } else if (!isValidEmail(email)) {
    emailError.textContent = "Please enter a valid email, like name@example.com.";
    emailInput.classList.add("invalid");
  } else {
    emailError.textContent = "";
    emailInput.classList.remove("invalid");
    successMessage.textContent = "Thanks! Your message looks good.";
    form.reset();
  }
});

// ---------- 3. Back to top button ----------
const topButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  topButton.classList.toggle("show", window.scrollY > 300);
});

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
