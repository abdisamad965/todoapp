document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");

  loadTodos();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const task = input.value.trim();
    if (task !== "") {
      addTodo(task);
      input.value = "";
      saveTodos();
    }
  });

  list.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      e.target.parentElement.remove();
      saveTodos();
    } else if (e.target.tagName === "LI") {
      e.target.classList.toggle("completed");
      saveTodos();
    }
  });

  function addTodo(task) {
    const li = document.createElement("li");
    li.textContent = task;
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    li.appendChild(delBtn);
    list.appendChild(li);
  }

  function saveTodos() {
    const todos = [];
    list.querySelectorAll("li").forEach((li) => {
      todos.push({
        text: li.firstChild.textContent,
        completed: li.classList.contains("completed"),
      });
    });
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  function loadTodos() {
    const saved = localStorage.getItem("todos");
    if (saved) {
      JSON.parse(saved).forEach(({ text, completed }) => {
        addTodo(text);
        if (completed) list.lastChild.classList.add("completed");
      });
    }
  }
});
