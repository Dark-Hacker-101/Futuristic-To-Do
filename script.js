let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

const addBtn = document.getElementById("addBtn");
if (addBtn) {
    const taskInput = document.getElementById("newTask");
    addBtn.addEventListener("click", () => {
        if (taskInput.value.trim() === "") return;
        tasks.push({ text: taskInput.value, completed: false });
        saveTasks();
        taskInput.value = "";
        renderTasks();
    });
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    const completedList = document.getElementById("completedList");

    if (taskList) taskList.innerHTML = "";
    if (completedList) completedList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task.text;

        if (!task.completed && taskList) {
            const completeBtn = document.createElement("button");
            completeBtn.textContent = "✓";
            completeBtn.addEventListener("click", () => {
                tasks[index].completed = true;
                saveTasks();
                renderTasks();
            });
            li.appendChild(completeBtn);
            taskList.appendChild(li);
        } else if (task.completed && completedList) {
            completedList.appendChild(li);
        }
    });
}

renderTasks();

const darkModeToggle = document.getElementById("darkMode");
if (darkModeToggle) {
    darkModeToggle.addEventListener("change", () => {
        document.body.classList.toggle("dark", darkModeToggle.checked);
    });
}
