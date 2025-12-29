const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const listCard = document.getElementById("listCard");

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    //  First task add aagumbothu card show aagum
    listCard.style.display = "block";

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = text;
    span.onclick = () => li.classList.toggle("completed");

    const actions = document.createElement("div");
    actions.className = "actions";

    const edit = document.createElement("i");
    edit.className = "fas fa-pen edit";
    edit.onclick = () => {
        const newText = prompt("Edit task", span.innerText);
        if (newText) span.innerText = newText;
    };

    const del = document.createElement("i");
    del.className = "fas fa-trash delete";
    del.onclick = () => {
        li.remove();

        //  ellam delete pannita card marainjidum
        if (taskList.children.length === 0) {
            listCard.style.display = "none";
        }
    };

    actions.append(edit, del);
    li.append(span, actions);
    taskList.appendChild(li);

    taskInput.value = "";
}
