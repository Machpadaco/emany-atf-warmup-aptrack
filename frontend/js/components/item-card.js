function createItemCard(item) {
  const card = document.createElement("article");
  card.className = "item-card" + (item.isDone ? " done" : "");

  const label = document.createElement("label");
  label.className = "item-check";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.isDone;
  checkbox.addEventListener("change", () => toggleItem(item));

  const title = document.createElement("span");
  title.className = "item-title";
  title.textContent = item.title;

  const status = document.createElement("span");
  status.className = "item-status";
  status.textContent = item.isDone ? "Done" : "Open";

  label.append(checkbox, title, status);
  card.appendChild(label);

  if (item.notes) {
    const notes = document.createElement("p");
    notes.className = "muted item-notes";
    notes.textContent = item.notes;
    card.appendChild(notes);
  }

  const actions = document.createElement("div");
  actions.className = "item-actions";

  const editBtn = document.createElement("button");
  editBtn.className = "btn-secondary";
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => editItem(item));

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn-danger";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteItem(item));

  actions.append(editBtn, deleteBtn);
  card.appendChild(actions);
  return card;
}