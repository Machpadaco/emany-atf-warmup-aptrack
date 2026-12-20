async function apiRequest(url, options = {}) {
  const response = await fetch(API_BASE + url, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

function showMessage(elementId, message, type) {
  const el = document.getElementById(elementId);
  el.textContent = message;
  el.className = type + " show";
}