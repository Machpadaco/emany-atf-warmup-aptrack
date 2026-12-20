loadResponsiveCSS([
  "css/responsive/header-responsive.css",
  "css/responsive/footer-responsive.css",
  "css/responsive/dashboard-responsive.css"
]);

let currentLists = [];

async function loadDashboard() {
  try {
    const user = await apiRequest("/api/auth/me");
    document.getElementById("welcome").textContent = "Welcome, " + user.name;

    const statsResponse = await fetch("components/dashboard-stats.html");
    document.getElementById("dashboardStats").innerHTML = await statsResponse.text();

    await loadLists();
  } catch (error) {
    window.location.href = "index.html";
  }
}

async function loadLists() {
  currentLists = await apiRequest("/api/lists");
  renderLists();
}

function renderLists() {
  const container = document.getElementById("listsContainer");
  const empty = document.getElementById("emptyLists");
  container.innerHTML = "";

  updateDashboardStats(currentLists);

  if (currentLists.length === 0) {
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  currentLists.forEach((list) => {
    container.appendChild(createListCard(list));
  });
}

document.getElementById("createListForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("createListBtn");
  btn.disabled = true;
  btn.textContent = "Creating...";

  try {
    const title = document.getElementById("listTitle").value.trim();
    const description = document.getElementById("listDescription").value.trim();

    await apiRequest("/api/lists", {
      method: "POST",
      body: JSON.stringify({ title, description })
    });

    document.getElementById("createListForm").reset();
    showMessage("listMessage", "Workflow list created successfully", "success");
    await loadLists();
  } catch (error) {
    showMessage("listMessage", error.message, "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Create List";
  }
});

async function renameList(list) {
  const newTitle = prompt("Rename workflow list:", list.title);
  if (newTitle === null) return;
  if (!newTitle.trim()) {
    alert("List title cannot be empty");
    return;
  }

  const newDescription = prompt("Description:", list.description || "");
  if (newDescription === null) return;

  try {
    await apiRequest("/api/lists/" + list._id, {
      method: "PUT",
      body: JSON.stringify({ title: newTitle.trim(), description: newDescription.trim() })
    });
    await loadLists();
  } catch (error) {
    alert(error.message);
  }
}

async function deleteList(list) {
  const confirmed = confirm(
    "Delete workflow list \"" + list.title + "\"?\n\nThis will also delete all items inside it. This cannot be undone."
  );
  if (!confirmed) return;

  try {
    await apiRequest("/api/lists/" + list._id, { method: "DELETE" });
    await loadLists();
  } catch (error) {
    alert(error.message);
  }
}

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await apiRequest("/api/auth/logout", { method: "POST" });
  window.location.href = "index.html";
});

loadDashboard();