const cardSelector = ".task-card";
const dropSelector = ".drop-target";
let cardCounter = document.querySelectorAll(cardSelector).length;

function handleDragStart(event) {
    if (!(event.target instanceof HTMLElement)) return;
    event.dataTransfer?.setData("text/plain", event.target.id);
    event.target.classList.add("dragging");
}

function handleDragEnd(event) {
    if (!(event.target instanceof HTMLElement)) return;
    event.target.classList.remove("dragging");
}

function handleDragOver(event) {
    event.preventDefault();
    if (!(event.currentTarget instanceof HTMLElement)) return;
    event.currentTarget.classList.add("is-over");
}

function handleDragLeave(event) {
    if (!(event.currentTarget instanceof HTMLElement)) return;
    event.currentTarget.classList.remove("is-over");
}

function handleDrop(event) {
    event.preventDefault();
    const dropZone = event.currentTarget;
    if (!(dropZone instanceof HTMLElement)) return;
    const cardId = event.dataTransfer?.getData("text/plain");
    if (!cardId) return;
    const card = document.getElementById(cardId);
    if (!card) return;
    dropZone.appendChild(card);
    dropZone.classList.remove("is-over");
}

function initCard(card) {
    card.id = card.id || `task-${++cardCounter}`;
    card.addEventListener("dragstart", handleDragStart);
    card.addEventListener("dragend", handleDragEnd);
}

function attachDragAndDrop() {
    document.querySelectorAll(cardSelector).forEach(initCard);
    document.querySelectorAll(dropSelector).forEach((dropZone) => {
        dropZone.addEventListener("dragover", handleDragOver);
        dropZone.addEventListener("dragleave", handleDragLeave);
        dropZone.addEventListener("drop", handleDrop);
  });
}

function handleAddTask() {
    const text = prompt("Текст новой задачи", "Начать миссию?")?.trim();
    if (!text) {
        return;
  }
    const newCard = document.createElement("article");
    newCard.className = "task-card";
    newCard.draggable = true;
    newCard.textContent = text;
    initCard(newCard);
    document.querySelector('[data-column="planning"] .drop-target')?.appendChild(newCard);
}

document.getElementById("addTaskButton")?.addEventListener("click", handleAddTask);
attachDragAndDrop();

