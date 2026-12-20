function updateDashboardStats(lists) {
  const totalOpen = lists.reduce((sum, list) => sum + list.openItems, 0);
  const totalDone = lists.reduce((sum, list) => sum + list.doneItems, 0);

  document.getElementById("statLists").textContent = lists.length;
  document.getElementById("statOpen").textContent = totalOpen;
  document.getElementById("statDone").textContent = totalDone;
}