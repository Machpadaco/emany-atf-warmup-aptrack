function createListCard(list) {
  const card = document.createElement("article");
  card.className = "list-card";

  const title = document.createElement("h3");
  title.textContent = list.title;

  const description = document.createElement("p");
  description.className = "muted";
  description.textContent = list.description || "No description";

  const meta = document.createElement("p");
  meta.className = "list-meta";
  meta.textContent = list.openItems + " open • " + list.doneItems + " done • " + list.totalItems + " total";

  const actions = document.createElement("div");
  actions.className = "list-actions";

  const openLink = document.createElement("a");
  openLink.className = "btn";
  openLink.href = "list.html?id=" + list._id;
  openLink.textContent = "Open";

  const renameBtn = document.createElement("button");
  renameBtn.className = "btn-secondary";
  renameBtn.textContent = "Rename";
  renameBtn.addEventListener("click", () => renameList(list));

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn-danger";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteList(list));

  actions.append(openLink, renameBtn, deleteBtn);
  card.append(title, description, meta, actions);
  return card;
}