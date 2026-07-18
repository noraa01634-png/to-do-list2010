let title = document.getElementById("title")
let taskInput = document.getElementById("taskInput")
let addBtn = document.getElementById("addBtn")
let messege = document.getElementById("messege")
let taskCount = document.getElementById("taskCount")
let taskList = document.getElementById("taskList")

let count = 0
addBtn.addEventListener("click",function(){
    let taskText = taskInput.value
    if (taskText === ""){
    messege.textContent = "please Enter New Task"
    return
    }

let li = document.createElement("li")

let taskSpan = document.createElement("Span")
taskSpan.textContent =  taskText 
let noteInput = document.createElement("Input")
noteInput.type ="text"
noteInput.placeholder="Add a note"

let deleteBtn = document.createElement("button")
deleteBtn.textContent = "Delete" 

li.appendChild(taskSpan)
li.appendChild(noteInput)
li.appendChild(deleteBtn)
taskList.appendChild(li)
    messege.textContent = "Task Added Succesfully"
    count++
    textCount.textContent = count

    taskInpet.value=""

    deleteBtn.addEventListener("click" , function(){
        list.remove()
        count--
        taskCount.textContent = count
        messege.textContent = "Task Deleted"
    })
})