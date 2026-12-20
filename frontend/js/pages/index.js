loadResponsiveCSS([
  "css/responsive/header-responsive.css",
  "css/responsive/footer-responsive.css",
  "css/responsive/index-responsive.css"
]);

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("loginBtn");
  btn.disabled = true;
  btn.textContent = "Logging in...";

  try {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    showMessage("loginMessage", "Login successful. Redirecting...", "success");
    setTimeout(() => { window.location.href = "dashboard.html"; }, 600);
  } catch (error) {
    showMessage("loginMessage", error.message, "error");
    btn.disabled = false;
    btn.textContent = "Login";
  }
});