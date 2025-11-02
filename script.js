function updateDateTime() {
  const now = new Date();
  const options = { year: "numeric", month: "long", day: "numeric" };
  const dateStr = now.toLocaleDateString("id-ID", options);
  const timeStr = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  document.getElementById("current-date").textContent = `${dateStr} ${timeStr}`;
}

updateDateTime();
setInterval(updateDateTime, 1000);

let todoList = [];
let doneList = [];

function validateForm() {
  const todoInput = document.getElementById("taskInput").value.trim();
  const priorityInput = document.getElementById("prioritySelect").value;
  const dateInput = document.getElementById("dateInput").value;

  // Check if inputs are empty
  if (todoInput === "" || priorityInput === "" || dateInput === "") {
    alert("Please fill in all required fields.");
  } else {
    // Add the inputs to the todoList list
    addToDo(todoInput, priorityInput, dateInput);

    // Clear the input fields
    document.getElementById("taskInput").value = "";
    document.getElementById("prioritySelect").value = "Low";
    document.getElementById("dateInput").value = "";
  }
}

function addToDo(todo, priority, date) {
  const todoItem = {
    task: todo,
    priorityLevel: priority,
    dueDate: date,
    status: "Not Done",
    doneTime: null,
  };

  todoList.push(todoItem);

  displayToDos();
}

function displayToDos() {
  const todoListElement = document.getElementById("todo-list");
  todoListElement.innerHTML = "";

  let html = `
    <table> 
    <thead> 
    <tr> 
    <th>#</th>
    <th>Task</th>
    <th>Priority</th>
    <th>Deadline</th>
    <th>Status</th>
    <th>Action</th>
    </tr>
    </thead>
    <tbody>
    `;
  if (todoList.length === 0) {
    html += `
        <tr>
            <td colspan="6" class="no-todo">
            No todos added yet.
            </td>
        </tr>
        `;
  } else {
    todoList.forEach((item, index) => {
      const statusClass =
        item.status === "Not Done"
          ? "not-done"
          : item.status === "On Progress"
          ? "progress"
          : "done";

      html += `
          <tr>
            <td>${index + 1}</td>
            <td>${item.task}</td>
            <td>${item.priorityLevel}</td>
            <td>${item.dueDate}</td>
            <td>
            <button class="arrow-btn" onClick="updateStatus(${index}, -1)">&#9664;</button>
            <span class="status ${statusClass}">${item.status}</span>
            <button class="arrow-btn" onClick="updateStatus(${index}, 1)">&#9654;</button>
            </td>
            <td>
            <button class="delete-btn" onClick="deleteTodo(${index})">Delete</button>
            </td>
            </tr>
            `;
    });
  }
  html += `</tbody></table>`;
  todoListElement.innerHTML = html;
}

// Urutan status
const statuses = ["Not Done", "On Progress", "Done"];
function updateStatus(index, direction) {
  const task = todoList[index];
  const currentStatus = task.status;
  let newIndex = statuses.indexOf(currentStatus) + direction;

  if (newIndex < 0) newIndex = 0;
  if (newIndex > 2) newIndex = 2;

  todoList[index].status = statuses[newIndex];

  if (statuses[newIndex] === "Done") {
    const now = new Date();
    task.doneTime = now.toLocaleString();
    doneList.push(task);
    todoList.splice(index, 1);
  }
  displayToDos();
  displayDone();
}

function displayDone() {
  const doneListElement = document.getElementById("done-list");
  doneListElement.innerHTML = "";

  let html = `
    <table> 
    <thead> 
    <tr> 
    <th>#</th>
    <th>Task</th>
    <th>Priority</th>
    <th>Deadline</th>
    <th>Done Date</th>
    <th>Action</th>
    </tr>
    </thead>
    <tbody>
    `;

  if (doneList.length === 0) {
    html += `
        <tr>
            <td colspan="6" class="no-done">
            No todos done yet.
            </td>
        </tr>
        `;
  } else {
    doneList.forEach((item, index) => {
      html += `
        <tr class="done">
        <td>${index + 1}</td>
        <td>${item.task}</td>
        <td>${item.priorityLevel}</td>
        <td>${item.dueDate}</td>
        <td>${item.doneTime || "-"}</td>
        <td>
            <button class="delete-btn" onClick="deleteDone(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
  }
  html += "</tbody></table>";
  doneListElement.innerHTML = html;
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  displayToDos();
}

function deleteDone(index) {
  doneList.splice(index, 1);
  displayDone();
}

function clearTodos() {
  // Clear the todolist array
  todoList = [];
  // Clear the displayed todo list
  displayToDos();
}

function clearDone() {
  // Clear the todolist array
  doneList = [];
  // Clear the displayed todo list
  displayDone();
}

displayToDos();
displayDone();
