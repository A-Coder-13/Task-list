const input = document.getElementById("input")
const add = document.getElementById("add")
const task_list = document.getElementById("task-list")

let task_array = JSON.parse(localStorage.getItem("task")) || []
let upid = null

add.addEventListener("click", () => {
    if (add.innerText === "Add Task") {
        createTask()
    } else {
        // Close dialog first if editing
        const dialog = document.getElementById(`my${upid}`)
        if (dialog) dialog.close()

        updateTask(upid)
    }
    showTasks()
})

// Create new task
function createTask() {
    let task = input.value.trim()
    if (task) {
        task_array.push({ task })
        localStorage.setItem("task", JSON.stringify(task_array))
        input.value = ""
    } else {
        alert("Task cannot be empty")
    }
}

// Show tasks
function showTasks() {
    task_list.innerHTML = ""
    task_array.forEach((task, index) => {
        task_list.innerHTML += `
        <li id="task${index}">
            <span>${task.task}</span>
        
            <div class="right-actions">
        
                <!-- Complete Button -->
                <button class="complete-btn" onclick="completeTask(${index}); event.stopPropagation();">
                    ✔
                </button>
        
                <!-- Menu Button (opens modal) -->
                <button class="menu-btn" onclick="document.getElementById('my${index}').showModal(); event.stopPropagation();">
                    ⋮
                </button>
        
            </div>
        </li>
        
        
        <dialog id="my${index}">
            <div class="Content">
                <h2>Task</h2>
                <p>${task.task}</p>
            </div>
        
            <div class="buttons">
                <button onclick="editTask(${index})">Update</button>
                <button onclick="deleteTask(${index})">Delete</button>
                <button onclick="document.getElementById('my${index}').close()">Close</button>
            </div>
        </dialog>
        
        `
    })
}

// Delete task
function deleteTask(id) {
    task_array.splice(id, 1)
    localStorage.setItem("task", JSON.stringify(task_array))
    showTasks()
}

// Edit task
function editTask(id) {
    input.value = task_array[id].task
    add.innerText = "Update"
    upid = id

    // Close the dialog immediately
    const dialog = document.getElementById(`my${id}`)
    if (dialog) dialog.close()
}

// Update task
function updateTask(id) {
    let updated = input.value.trim()
    if (!updated) {
        alert("Task cannot be empty")
        return
    }
    task_array.splice(id, 1, { task: updated })
    localStorage.setItem("task", JSON.stringify(task_array))
    input.value = ""
    add.innerText = "Add Task"
}
function completeTask(id){
    let task = document.getElementById('task' + id)
    task.setAttribute("disapled","true")
    task.setAttribute("class","completed")

}

showTasks()
