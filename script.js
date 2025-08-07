const addBtn = document.getElementById("add-btn");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

addBtn.addEventListener("click", function () {
  const task = todoInput.value.trim();

  if (task !== "") {
    const li = document.createElement("li");
    li.textContent = task;

    // Remove item on click
    li.addEventListener("click", function () {
      todoList.removeChild(li);
    });

    todoList.appendChild(li);
    todoInput.value = ""; // clear input
  }
});
