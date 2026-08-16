const API_URL = (window.API_URL || "").replace(/\/+$/, "");

const form = document.getElementById("trial-form");
const emailInput = document.getElementById("email");
const statusEl = document.getElementById("status");

function setStatus(message, kind) {
  statusEl.textContent = message;
  statusEl.className = "status " + (kind || "pending");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  if (!email) {
    setStatus("Please enter an email address.", "err");
    return;
  }

  if (!API_URL || API_URL === "REPLACE_WITH_RENDER_URL") {
    setStatus("Backend URL not configured yet. Open /config.js and set window.API_URL.", "err");
    return;
  }

  const submitBtn = form.querySelector("button");
  submitBtn.disabled = true;
  setStatus("Sending...");

  try {
    const res = await fetch(`${API_URL}/api/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    setStatus(data.message, data.ok ? "ok" : "err");
  } catch (err) {
    setStatus("Something went wrong: " + err.message + ". Check that the backend is running.", "err");
  } finally {
    submitBtn.disabled = false;
  }
});