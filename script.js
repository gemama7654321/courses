document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", e => {
    if (link.getAttribute("href").includes(".html")) {
      e.preventDefault();
      document.body.style.opacity = "0";
      setTimeout(() => { window.location.href = link.href; }, 300);
    }
  });
});

function sendMessage(e) {
  e.preventDefault();
  document.getElementById("msg").textContent = "تم إرسال رسالتك بنجاح ❤️";
}

function scrollToCourses() {
  document.getElementById("courses").scrollIntoView({ behavior: "smooth" });
}
