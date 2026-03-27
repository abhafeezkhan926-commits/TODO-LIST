let editingTask = null;

function addTask() {
    let input = document.getElementById("todoInput");
    let taskText = input.value;

    if (taskText.trim() === "") {
        alert("PLZ enter any task first!!!");
        return;
    }

    if (editingTask !== null) {
        editingTask.querySelector("span").innerText = taskText;
        editingTask = null;
        input.value = "";
        return;
    }

    let taskDiv = document.createElement("div");

    let span = document.createElement("span");
    span.innerText = taskText;

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.onclick = function () {
        input.value = span.innerText;
        editingTask = taskDiv;
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function () {
        taskDiv.remove();
    };

    taskDiv.appendChild(span);
    taskDiv.appendChild(editBtn);
    taskDiv.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(taskDiv);

    input.value = "";
}