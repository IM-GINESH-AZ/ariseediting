\
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.querySelector(".order-form");
const status = form.querySelector(".form-status");
const submitButton = form.querySelector(".submit-button");

// Paste the deployed Google Apps Script Web App URL here after setup.
const ORDER_ENDPOINT = "https://script.google.com/macros/s/AKfycby04inM_NkMO0i5XUVOiMfn2N-ftPNpAykITQtrHNpo40RQ1ivodklEzIfhYs401SHkxg/exec";

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  if (!ORDER_ENDPOINT.startsWith("https://script.google.com/macros/s/")) {
    status.textContent = "The order form is not connected yet. Complete the Google Apps Script setup in README.md.";
    return;
  }

  submitButton.disabled = true;
  status.textContent = "Sending your order request…";

  try {
    // Google Apps Script redirects after POST; no-cors avoids browser CORS blocking.
    // The endpoint sends the email server-side using your Google account.
    await fetch(ORDER_ENDPOINT, {
      method: "POST",
      body: new URLSearchParams(new FormData(form)),
      mode: "no-cors"
    });

    status.textContent = "Your request was submitted. If you don't hear back, please contact the channel owner.";
    form.reset();
  } catch (error) {
    status.textContent = "Could not submit right now. Please check your connection and try again.";
  } finally {
    submitButton.disabled = false;
  }
});
