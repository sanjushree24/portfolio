// 1. Phone menu: open and close
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// 2. Dark mode button
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});

// 3. Click a skill to see its level
const skillButtons = document.querySelectorAll(".skill");
const skillInfo = document.getElementById("skillInfo");
skillButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    skillButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    skillInfo.textContent = btn.textContent + ": " + btn.dataset.level;
  });
});

// 4. Contact form: opens your email app with the message ready
const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  if (name === "" || message === "") {
    formNote.textContent = "Please fill in your name and message.";
    return;
  }
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message);
  window.location.href = "mailto:sanjushree708@gmail.com?subject=" + subject + "&body=" + body;
  formNote.textContent = "Opening your email app...";
});
