document.getElementById("year").textContent = new Date().getFullYear();

// A friendly confirmation before the browser submits the form to FormSubmit.
const form = document.querySelector(".order-form");
form.addEventListener("submit", () => {
  const status = form.querySelector(".form-status");
  status.textContent = "Sending your order request…";
});
