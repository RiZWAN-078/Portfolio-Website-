// 1. Light / dark theme button
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  const html = document.documentElement;
  const goingLight = html.getAttribute("data-bs-theme") === "dark";
  html.setAttribute("data-bs-theme", goingLight ? "light" : "dark");
  themeBtn.textContent = goingLight ? "Dark mode" : "Light mode";
});

// 2. "Save as PDF" button opens the print dialog
document.querySelectorAll(".print-btn").forEach(function (btn) {
  btn.addEventListener("click", function () { window.print(); });
});

// 3. "Back to top" button appears after scrolling down
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", function () {
  topBtn.classList.toggle("show", window.scrollY > 500);
});
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 4. "Copy email" button
const copyBtn = document.getElementById("copyBtn");
copyBtn.addEventListener("click", function () {
  const email = document.getElementById("emailText").textContent;
  const done = function () {
    copyBtn.textContent = "Copied!";
    setTimeout(function () { copyBtn.textContent = "Copy email"; }, 2000);
  };
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email).then(done, function () { copyBtn.textContent = "Press and hold to copy"; });
  } else {
    copyBtn.textContent = "Press and hold to copy";
  }
});

// 5. Contact form: check the fields, then open the visitor's email app
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    status.textContent = "";
    return;
  }
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const body = message + "\n\nFrom: " + name + " (" + email + ")";
  window.location.href = "mailto:rizwanmarif061@gmail.com?subject=" +
    encodeURIComponent("Portfolio message from " + name) +
    "&body=" + encodeURIComponent(body);
  status.textContent = "Thanks, " + name + "! Your email app should open now.";
  status.className = "mt-3 text-success";
  form.reset();
  form.classList.remove("was-validated");
});

// 6. Footer year
document.getElementById("year").textContent = new Date().getFullYear();
