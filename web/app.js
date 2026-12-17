const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const prioritySelect = document.getElementById("priority");
const titleError = document.getElementById("titleError");
const charCount = document.getElementById("charCount");
const taskList = document.getElementById("taskList");

titleInput.addEventListener("input", () => {
  const len = titleInput.value.length;
  charCount.textContent = `${len} character${len === 1 ? "" : "s"}`;
  if (titleInput.value.trim().length >= 3) {
    titleError.textContent = "";
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const priority = prioritySelect.value;

  if (title.length < 3) {
    titleError.textContent = "Title must be at least 3 characters.";
    return;
  }

  titleError.textContent = "";

  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  const span = document.createElement("span");
  span.textContent = `${title} (${priority})`;
  span.style.cursor = "pointer";
  span.addEventListener("click", () => {
    span.classList.toggle("done");
  });

  const delBtn = document.createElement("button");
  delBtn.className = "btn btn-sm btn-danger";
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  form.reset();
  charCount.textContent = "0 characters";
});