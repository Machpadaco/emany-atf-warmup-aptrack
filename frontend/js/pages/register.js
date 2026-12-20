loadResponsiveCSS([
  "css/responsive/header-responsive.css",
  "css/responsive/footer-responsive.css",
  "css/responsive/register-responsive.css"
]);

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const btn = document.getElementById("registerBtn");

  if (password !== confirmPassword) {
    showMessage("registerMessage", "Passwords do not match", "error");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Creating account...";

  try {
    await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    });

    showMessage("registerMessage", "Account created. Redirecting...", "success");
    setTimeout(() => { window.location.href = "dashboard.html"; }, 600);
  } catch (error) {
    showMessage("registerMessage", error.message, "error");
    btn.disabled = false;
    btn.textContent = "Sign Up";
  }
});