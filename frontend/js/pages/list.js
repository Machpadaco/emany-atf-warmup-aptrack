loadResponsiveCSS([
  "css/responsive/header-responsive.css",
  "css/responsive/footer-responsive.css",
  "css/responsive/list-responsive.css"
]);

const params = new URLSearchParams(window.location.search);
const listId = params.get("id");
let currentList = null;
let currentItems = [];

async function loadListPage() {
  if (!listId) {
    window.location.href = "dashboard.html";
    return;
  }

  try {
    await apiRequest("/api/auth/me");
  } catch (error) {
    window.location.href = "index.html";
    return;
  }

  try {
    currentList = await apiRequest("/api/lists/" + listId);
    document.getElementById("listTitle").textContent = currentList.title;
    document.getElementById("listDescription").textContent = currentList.description || "No description";
    currentItems = currentList.items || [];
    renderItems();
  } catch (error) {
    document.getElementById("listTitle").textContent = "List not found";
    showMessage("itemMessage", error.message, "error");
  }
}

function renderItems() {
  const container = document.getElementById("itemsContainer");
  const empty = document.getElementById("emptyItems");
  container.innerHTML = "";

  const done = currentItems.filter((item) => item.isDone).length;
  const open = currentItems.length - done;
  document.getElementById("listMeta").textContent =
    open + " open • " + done + " done • " + currentItems.length + " total";

  if (currentItems.length === 0) {
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  currentItems.forEach((item) => container.appendChild(createItemCard(item)));
}

async function reloadItems() {
  currentItems = await apiRequest("/api/items/list/" + listId);
  renderItems();
}

document.getElementById("createItemForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("createItemBtn");
  btn.disabled = true;
  btn.textContent = "Adding...";

  try {
    const title = document.getElementById("itemTitle").value.trim();
    const notes = document.getElementById("itemNotes").value.trim();

    await apiRequest("/api/items/" + listId, {
      method: "POST",
      body: JSON.stringify({ title, notes })
    });

    document.getElementById("createItemForm").reset();
    showMessage("itemMessage", "Item added successfully", "success");
    await reloadItems();
  } catch (error) {
    showMessage("itemMessage", error.message, "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Add Item";
  }
});

async function toggleItem(item) {
  try {
    await apiRequest("/api/items/" + item._id + "/toggle", { method: "PATCH" });
    await reloadItems();
  } catch (error) {
    alert(error.message);
    await reloadItems();
  }
}

async function editItem(item) {
  const newTitle = prompt("Edit item title:", item.title);
  if (newTitle === null) return;
  if (!newTitle.trim()) { alert("Item title cannot be empty"); return; }

  const newNotes = prompt("Notes:", item.notes || "");
  if (newNotes === null) return;

  try {
    await apiRequest("/api/items/" + item._id, {
      method: "PUT",
      body: JSON.stringify({ title: newTitle.trim(), notes: newNotes.trim(), isDone: item.isDone })
    });
    await reloadItems();
  } catch (error) {
    alert(error.message);
  }
}

async function deleteItem(item) {
  const confirmed = confirm("Delete item \"" + item.title + "\"? This cannot be undone.");
  if (!confirmed) return;

  try {
    await apiRequest("/api/items/" + item._id, { method: "DELETE" });
    await reloadItems();
  } catch (error) {
    alert(error.message);
  }
}

loadListPage();