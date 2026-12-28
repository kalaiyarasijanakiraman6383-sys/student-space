// Get HTML elements
const taskInput = document.getElementById("task");
const deadlineInput = document.getElementById("deadline");
const categoryInput = document.getElementById("category");

const addButton = document.querySelector(
    'button[type="button"]'
);

const taskList = document.querySelector(
    "main section:nth-of-type(3) ul"
);

// Get progress elements
const progressSection = [...document.querySelectorAll("main section")]
    .find(section =>
        section.querySelector("h2")?.textContent.includes("Progress")
    );

const progressTexts = progressSection.querySelectorAll("p");
const progressBar = progressSection.querySelector("progress");

// Convert existing tasks into interactive tasks
const tasks = [];

taskList.querySelectorAll("li").forEach(item => {
    const taskName = item.textContent.trim();

    tasks.push({
        name: taskName,
        completed: false
    });
});

function updateProgress() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    progressTexts[0].textContent = "Total Tasks: " + total;
    progressTexts[1].textContent = "Pending Tasks: " + pending;
    progressTexts[2].textContent = "Completed Tasks: " + completed;

    progressBar.max = total || 1;
    progressBar.value = completed;
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {

            task.completed = checkbox.checked;

            displayTasks();
            updateProgress();

        });

        const span = document.createElement("span");
        span.textContent = task.name;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        li.appendChild(checkbox);
        li.appendChild(span);

        taskList.appendChild(li);

    });

}

// Add new task
addButton.addEventListener("click", () => {

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task name!");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    taskInput.value = "";
    deadlineInput.value = "";

    displayTasks();
    updateProgress();

    alert("Task Added Successfully!");

});

// Initial display
displayTasks();
updateProgress();