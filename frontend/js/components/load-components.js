async function loadComponent(elementId, filePath) {
  const element = document.getElementById(elementId);
  if (!element) return;
  try {
    const response = await fetch(filePath);
    element.innerHTML = await response.text();
  } catch (error) {
    console.error("Failed to load component:", filePath, error);
  }
}

function loadResponsiveCSS(files) {
  files.forEach((file) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = file;
    document.head.appendChild(link);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("header", "components/header.html");
  loadComponent("footer", "components/footer.html");
});