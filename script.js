let tasks = [];

const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

function handleSubmission(event) {
    event.preventDefault();

    const taskName = document.getElementById("taskName").value;
    const taskDescription = document.getElementById("taskDescription").value;
    const taskDeadline = document.getElementById("taskDeadline").value;

    if (!taskName || !taskDeadline) {
        alert("Task name and deadline are required!");
        return;
    }

    tasks.push({
        name: taskName,
        description: taskDescription,
        deadline: taskDeadline,
        completed: false
    });

    taskForm.reset();
    render();
}

function render() {
    taskTable.innerHTML = tasks.map((task, index) => `
        <tr class="${task.completed ? 'completed' : ''}">
            <td>${task.name}</td>
            <td>${task.description}</td>
            <td>${task.deadline}</td>
            <td>${task.completed ? 'Done' : 'Pending'}</td>
            <td>
                <button onclick="toggleComplete(${index})">Complete</button>
                <button onclick="removeTask(${index})">Remove</button>
            </td>
        </tr>
    `).join("");
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    render();
}

function removeTask(index) {
    tasks.splice(index, 1);
    render();
}

taskForm.addEventListener("submit", handleSubmission);
render();