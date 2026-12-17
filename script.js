document.addEventListener("DOMContentLoaded", function () {
  const params = new URLSearchParams(window.location.search);
  const item = params.get("item");
  const subjectInput = document.getElementById("subject");

  if (item && subjectInput) {
    subjectInput.value = "حجز: " + item;
  }

  const fixedBtns = document.querySelectorAll(".fixed-book-btn");
  fixedBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.classList.add("clicked");
    });
  });

  const form = document.getElementById("contactForm");
  const status = document.getElementById("status");

  if (form && status) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();
      if (!name || !email || !subject || !message) {
        status.textContent = "يرجى ملء جميع الحقول.";
        status.style.color = "red";
        return;
      }
      status.textContent = "تم إرسال طلب الحجز بنجاح.";
      status.style.color = "green";
      form.reset();
    });
  }
});
