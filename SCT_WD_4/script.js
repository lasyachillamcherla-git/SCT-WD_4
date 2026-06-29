const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskPriority = document.getElementById("taskPriority");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const taskCounter = document.getElementById("taskCounter");
const searchTask = document.getElementById("searchTask");

const allTasksBtn = document.getElementById("allTasks");
const completedTasksBtn = document.getElementById("completedTasks");
const pendingTasksBtn = document.getElementById("pendingTasks");

// Load tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display all saved tasks
renderTasks();

// Add Task Button
addTask.addEventListener("click", addNewTask);

// Press Enter to Add Task
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addNewTask();
    }
});

// Search Tasks
searchTask.addEventListener("keyup", function () {

    const search = searchTask.value.toLowerCase();

    const allTaskElements = document.querySelectorAll(".task");

    allTaskElements.forEach(function (task) {

        const title = task.querySelector(".task-title").textContent.toLowerCase();

        if (title.includes(search)) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }

    });

});

// Show All Tasks
allTasksBtn.addEventListener("click", function () {
    renderTasks();
});

// Show Completed Tasks
completedTasksBtn.addEventListener("click", function () {

    renderTasks("completed");

});

// Show Pending Tasks
pendingTasksBtn.addEventListener("click", function () {

    renderTasks("pending");

});

// Add New Task
function addNewTask() {

    const task = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;
    const priority = taskPriority.value;

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const taskObj = {
        task: task,
        date: date,
        time: time,
        priority: priority,
        completed: false
    };

    tasks.push(taskObj);

    saveTasks();

    renderTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
    taskPriority.value = "High";
}

// Display Tasks
function renderTasks(filter = "all") {

    taskList.innerHTML = "";

    tasks.forEach(function (taskObj) {

        if (filter === "completed" && !taskObj.completed) {
            return;
        }

        if (filter === "pending" && taskObj.completed) {
            return;
        }

        displayTask(taskObj);

    });

    updateCounter();

}

// Display One Task
function displayTask(taskObj) {

    const li = document.createElement("li");
    li.classList.add("task");

    if (taskObj.completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <div class="task-info">

            <span class="task-title">${taskObj.task}</span>

            <span class="task-date">
                📅 ${taskObj.date || "No Date"} &nbsp;&nbsp;
                🕒 ${taskObj.time || "No Time"}
            </span>

            <span class="priority ${taskObj.priority.toLowerCase()}">
                ${taskObj.priority}
            </span>

        </div>

        <div class="buttons">

            <button class="complete">Complete</button>

            <button class="edit">Edit</button>

            <button class="delete">Delete</button>

        </div>
    `;

    taskList.appendChild(li);

    // Complete Task
    li.querySelector(".complete").addEventListener("click", function () {

        taskObj.completed = !taskObj.completed;

        saveTasks();

        renderTasks();

    });

    // Edit Task
    li.querySelector(".edit").addEventListener("click", function () {

        const newTask = prompt("Edit Task:", taskObj.task);

        if (newTask !== null && newTask.trim() !== "") {

            taskObj.task = newTask.trim();

            saveTasks();

            renderTasks();

        }

    });

    // Delete Task
    li.querySelector(".delete").addEventListener("click", function () {

        const confirmDelete = confirm("Are you sure you want to delete this task?");

        if (confirmDelete) {

            tasks = tasks.filter(function (t) {

                return t !== taskObj;

            });

            saveTasks();

            renderTasks();

        }

    });

}

// Save Tasks
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Update Counter
function updateCounter() {

    const completed = tasks.filter(function (task) {
        return task.completed;
    }).length;

    taskCounter.textContent =
        `Total Tasks: ${tasks.length} | Completed: ${completed}`;

}