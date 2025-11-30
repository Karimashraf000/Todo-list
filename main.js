let inputfield = document.getElementsByTagName("input")[0];
let btn = document.getElementById("addTaskButton");
let taskList = document.getElementById("Tasklist");

function addTask() {
    let task = inputfield.value;
    if (task === "" || task === null) {
        alert("Please enter a task");
    }
    else {
        let li = document.createElement("li");
        let span = document.createElement("span");

        li.innerHTML = task;
        taskList.appendChild(li);
    
        span.innerHTML = "&times";
        li.appendChild(span);
    }
    inputfield.value = "";
    Setlocal();
}
btn.addEventListener("click", addTask);



taskList.addEventListener("click",function removeTask(event) {
    let target = event.target;
    if (target.tagName === "SPAN") {
        target.parentNode.remove();
    }

});
inputfield.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }else if (e.key === "Escape") {
        removeTask();
    }
});
function Setlocal() {
    localStorage.setItem("taskList", taskList.innerHTML);
}
function loadtask() {
  if (localStorage.getItem("taskList")) {
        taskList.innerHTML = localStorage.getItem("taskList");
    }
}