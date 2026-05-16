const modal = document.getElementById("edit-modal");

const editName = document.getElementById("edit-name");
const editXP = document.getElementById("edit-xp");
const editDiff = document.getElementById("edit-difficulty");
const editNote = document.getElementById("edit-note");

let currentItem = null;

document.addEventListener("click", (e) => {

  if (e.target.textContent === "⚙️") {

    currentItem = e.target.closest(".habit-item, .todo-item");

    const nameEl =
      currentItem.querySelector(".habit-name, .todo-title");

    editName.value = nameEl.textContent;

    // Schwierigkeit holen (falls vorhanden)
    const meta = currentItem.querySelector(".habit-meta, .todo-meta")?.textContent || "";

    if (meta.includes("leicht")) editDifficulty.value = "leicht";
    else if (meta.includes("mittel")) editDifficulty.value = "mittel";
    else if (meta.includes("schwer")) editDifficulty.value = "schwer";

    modal.classList.remove("hidden");
  }

});



document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.add("hidden");
});



document.getElementById("save-edit").addEventListener("click", () => {

  if (!currentItem) return;

  const newName = editName.value;
  const newDifficulty = editDifficulty.value;

  // Name ändern
  const nameEl =
    currentItem.querySelector(".habit-name, .todo-title");

  if (nameEl) {
    nameEl.textContent = newName;
  }

  // Meta updaten (XP bleibt system-gesteuert!)
  const metaEl =
    currentItem.querySelector(".habit-meta, .todo-meta");

  if (metaEl) {
    metaEl.textContent =
      `⚙️ ${newDifficulty}`;
  }

  modal.classList.add("hidden");
});