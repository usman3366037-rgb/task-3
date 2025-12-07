const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
    taskList.innerHTML = "";

    emptyMsg.style.display = tasks.length === 0 ? "block" : "none";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <span>${task}</span>
            <div class="btns">
                <button class="edit" onclick="editTask(${index})">Edit</button>
                <button class="delete" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    if (input.value.trim() === "") return;
    tasks.push(input.value);
    input.value = "";
    save();
    showTasks();
});

function editTask(i){
    let updated = prompt("Edit task:", tasks[i]);
    if(updated){
        tasks[i] = updated;
        save();
        showTasks();
    }
}

function deleteTask(i){
    tasks.splice(i,1);
    save();
    showTasks();
}

function save(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

showTasks();
