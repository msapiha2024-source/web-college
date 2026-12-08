document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todoForm");
  const list = document.getElementById("todoList");
  const template = document.getElementById("task-template");
  const submitBtn = form.querySelector('button[type="submit"]');
  const statEl = document.getElementById("taskStat");

  let isEditing = false;
  let activeCard = null;

  const seed = [
    {
      id: 1,
      title: "Опрацювати роботу з DOM-шаблонами",
      description: "Клонування <template> та динамічне наповнення карток списку",
      tag: "Навчання",
      deadline: "2026-10-17",
      isDone: false
    },
    {
      id: 2,
      title: "Реалізувати делегування кліків",
      description: "Єдиний обробник на контейнері для виконання, редагування та видалення",
      tag: "Практика",
      deadline: "2026-10-22",
      isDone: true
    }
  ];

  function updateStat() {
    if (!statEl) return;
    const all = list.querySelectorAll(".task-card").length;
    const done = list.querySelectorAll(".task-card--done").length;
    statEl.textContent = `Усього: ${all} · Виконано: ${done}`;
  }

  function resetForm() {
    isEditing = false;
    activeCard = null;
    form.reset();
    submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-save"></use></svg><span>Додати задачу</span>`;
    submitBtn.classList.remove("btn--edit-mode");
    submitBtn.classList.add("btn--primary");
  }

  function addTask(task) {
    const frag = template.content.cloneNode(true);
    const card = frag.querySelector(".task-card");
    card.dataset.id = String(task.id);
    if (task.isDone) {
      card.classList.add("task-card--done");
      card.querySelector(".task-card__status").textContent = "Виконано";
    }
    card.querySelector(".task-card__title").textContent = task.title;
    card.querySelector(".task-card__tag").textContent = task.tag;
    card.querySelector(".task-card__desc").textContent = task.description;
    card.querySelector(".task-card__deadline").textContent = task.deadline || "Без дати";
    list.prepend(card);
    updateStat();
  }

  seed.forEach(addTask);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      title: String(fd.get("title") || "").trim(),
      description: String(fd.get("description") || "").trim(),
      tag: String(fd.get("tag") || "Навчання"),
      deadline: String(fd.get("deadline") || "")
    };
    if (!payload.title) return;

    if (isEditing && activeCard) {
      activeCard.querySelector(".task-card__title").textContent = payload.title;
      activeCard.querySelector(".task-card__desc").textContent = payload.description;
      activeCard.querySelector(".task-card__tag").textContent = payload.tag;
      activeCard.querySelector(".task-card__deadline").textContent = payload.deadline || "Без дати";
      resetForm();
    } else {
      addTask({ id: Date.now(), ...payload, isDone: false });
      form.reset();
    }
  });

  form.addEventListener("reset", resetForm);

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const card = btn.closest(".task-card");
    if (!card) return;

    if (btn.classList.contains("btn--delete")) {
      if (activeCard === card) resetForm();
      card.remove();
      updateStat();
    } else if (btn.classList.contains("btn--complete")) {
      const done = card.classList.toggle("task-card--done");
      card.querySelector(".task-card__status").textContent = done ? "Виконано" : "У роботі";
      updateStat();
    } else if (btn.classList.contains("btn--edit")) {
      isEditing = true;
      activeCard = card;
      form.elements.title.value = card.querySelector(".task-card__title").textContent;
      form.elements.description.value = card.querySelector(".task-card__desc").textContent;
      form.elements.tag.value = card.querySelector(".task-card__tag").textContent;
      const dl = card.querySelector(".task-card__deadline").textContent;
      form.elements.deadline.value = dl === "Без дати" ? "" : dl;

      submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-edit"></use></svg><span>Зберегти</span>`;
      submitBtn.classList.remove("btn--primary");
      submitBtn.classList.add("btn--edit-mode");
      form.elements.title.focus();
    }
  });
});
