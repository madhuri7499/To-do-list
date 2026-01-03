const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  // Create list item
  const li = document.createElement("li");

  // Create checkbox circle
  const checkCircle = document.createElement("div");
  checkCircle.className = "check-circle";

  // SVG checkmark inside circle
  checkCircle.innerHTML = `
    <svg viewBox="0 0 24 24">
      <path d="M20.285 6.709l-11.4 11.4-5.57-5.57 1.414-1.414 4.156 4.156 9.985-9.985z"/>
    </svg>
  `;

  // Toggle complete on clicking the circle or text
  checkCircle.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Create task text span
  const taskSpan = document.createElement("span");
  taskSpan.className = "task-text";
  taskSpan.textContent = taskText;

  // Also toggle complete when clicking the text
  taskSpan.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "×";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Append elements inside li
  li.appendChild(checkCircle);
  li.appendChild(taskSpan);
  li.appendChild(deleteBtn);

  // Add li to task list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
  taskInput.focus();
}
