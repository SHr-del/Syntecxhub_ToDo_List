const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector('#addButton');
const taskList = document.querySelector('#taskList');
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks(){
    taskList.innerHTML = "";
    tasks.forEach(function(task, index){
        const taskItem = document.createElement("div");
        const taskName = document.createElement("span");
        taskName.innerText = task.text;
        if (task.completed){
            taskName.classList.add("completed");
        }
        taskName.addEventListener("click", function(){
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        const editButton = document.createElement("button");
        editButton.innerHTML = "✏";
        editButton.addEventListener("click", function(){
            const newText = prompt("Edit your task:", task.text);
            if(newText !== null && newText.trim() !== ""){
                task.text = newText.trim();
                saveTasks();
                displayTasks();
            }
        })

        const deleteButton = document.createElement("button");
        deleteButton.innerText = "🧺";

        deleteButton.addEventListener("click", function(){
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        taskItem.appendChild(taskName);
        taskItem.appendChild(deleteButton);
        taskItem.appendChild(editButton);
        taskList.appendChild(taskItem);
    });
}
    

    function addTask(){
        const taskText = taskInput.value.trim();
        if (taskText === ""){
            alert("Please enter a task!");
            return;
        }

        

    const newTask = {
        text: taskText, completed: false
    };

    tasks.push(newTask);
    saveTasks();
    displayTasks();
    taskInput.value = "";

    
    }

    addButton.addEventListener("click", function(){
        addTask();
    });

   
 taskInput.addEventListener("keydown", function(event){
        if (event.key === "Enter"){
            event.preventDefault();
            addTask();
        }
    });

    displayTasks();