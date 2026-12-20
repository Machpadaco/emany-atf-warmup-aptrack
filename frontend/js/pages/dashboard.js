loadResponsiveCSS([
  "css/responsive/header-responsive.css",
  "css/responsive/footer-responsive.css",
  "css/responsive/dashboard-responsive.css"
]);

async function loadDashboard() {
  try {
    const user = await apiRequest("/api/auth/me");
    document.getElementById("welcome").textContent = "Welcome, " + user.name;
  } catch (error) {
    window.location.href = "index.html";
  }
}

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await apiRequest("/api/auth/logout", { method: "POST" });
  window.location.href = "index.html";
});

loadDashboard();