import "./style.css";
interface taskInterface {
  taskId: number;
  task: string;
  isCompleted: boolean;
}
let id = 0;
let taskArray: taskInterface[] = [];
const input = <HTMLInputElement>document.querySelector("input");
const button = <HTMLButtonElement>document.querySelector("button");
const myTasks = <HTMLDivElement>document.querySelector(".containerList");

button.addEventListener("click", (e) => {
  e.preventDefault();
  let value = input.value;
  input.value = "";
  if (value) {
    ++id;
    myTasks.innerHTML = "";
    let myObj: taskInterface = {
      taskId: id,
      task: value,
      isCompleted: false,
    };
    taskArray.push(myObj);
    createElements(taskArray);
  } else {
    alert("You must first enter a task");
  }
});

//Creating of elements inside container
function createElements(taskArray: taskInterface[]): void {
  taskArray.forEach((task) => {
    const individualDiv: HTMLDivElement = document.createElement("div");
    const checkList: HTMLInputElement = document.createElement("input");
    const span: HTMLSpanElement = document.createElement("span");
    const button: HTMLButtonElement = document.createElement("button");
    checkList.type = "checkbox";
    span.innerText = task.task;
    button.innerText = "Delete";

    button.onclick = () => {
      onDeleteHandler(task);
    };

    checkList.onclick = () => {
      isCheckedHandler(task);
      if (task.isCompleted) {
        checkList.checked = true;
        span.style.textDecorationLine = "line-through";
      }
    };

    if (task.isCompleted) {
      checkList.checked = true;
      span.style.textDecorationLine = "line-through";
    }

    console.log(task);
    individualDiv.append(checkList, span, button);
    AppendAll(individualDiv);
  });
}

//Appending All Elements inside that div
function AppendAll(individualDiv: HTMLDivElement): void {
  myTasks.append(individualDiv);
}

//Checking on individual tasks
function isCheckedHandler(task: taskInterface): void {
  console.log("Entered OnCheckedHandler");
  task.isCompleted = !task.isCompleted;
}

//Deletion of individual tasks
function onDeleteHandler(task: taskInterface): void {
  console.log("Entered OnDeleteHandler");
  let deleteIndex = taskArray.findIndex((item) => item.taskId === task.taskId);
  taskArray.splice(deleteIndex, 1);
  myTasks.innerHTML = "";
  createElements(taskArray);
}
