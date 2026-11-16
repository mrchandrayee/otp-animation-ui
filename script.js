const inputs = [...document.querySelectorAll(".otp-input")];
const loader = document.querySelector(".loader");
const statusMessage = document.getElementById("status-message");
const statusText = document.getElementById("status-text");
const successButton = document.getElementById("success-btn");
const failButton = document.getElementById("fail-btn");
const resetButton = document.getElementById("reset-btn");
let transitionTimer;

function clearStatus() {
  window.clearTimeout(transitionTimer);
  loader.style.display = "none";
  statusMessage.className = "status-message";
  statusText.textContent = "";
}

function getCode() {
  return inputs.map((input) => input.value).join("");
}

function setStatus(type) {
  clearStatus();
  loader.style.display = "block";

  transitionTimer = window.setTimeout(() => {
    loader.style.display = "none";
    statusMessage.className = `status-message ${type}`;
    statusText.textContent = type === "success"
      ? "Verified Successfully"
      : "Verification Failed";
  }, 650);
}

inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(-1);
    clearStatus();

    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      inputs[index - 1].focus();
    }
    if (event.key === "ArrowLeft" && index > 0) {
      inputs[index - 1].focus();
    }
    if (event.key === "ArrowRight" && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  input.addEventListener("paste", (event) => {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (!pasted) return;
    event.preventDefault();
    pasted.split("").forEach((digit, digitIndex) => {
      if (inputs[digitIndex]) inputs[digitIndex].value = digit;
    });
    inputs[Math.min(pasted.length, inputs.length - 1)].focus();
    clearStatus();
  });
});

successButton.addEventListener("click", () => setStatus("success"));
failButton.addEventListener("click", () => setStatus("error"));

resetButton.addEventListener("click", () => {
  clearStatus();
  inputs.forEach((input) => { input.value = ""; });
  inputs[0].focus();
});

// Keep the demo ready for typing when the page is opened.
window.addEventListener("load", () => inputs[0].focus());
