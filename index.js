let rootEl = document.getElementById("root");
let userInEl = document.getElementById("userIn");
let errorMsgEl = document.getElementById("errorMsg");


function getData(){
let localData = localStorage.getItem("todoList");

if(localData === null){
    return [];
}
else{
    let parsedData = JSON.parse(localData);
    return parsedData;
}
}

let todoList = getData();
function onStatusChange(tId,checkId){

    let myTitle = document.getElementById(tId);
    let myCheckbox= document.getElementById(checkId);
    let todoId = parseInt(tId.slice(5));

    if(myCheckbox.checked === true){
        myTitle.style.textDecoration ="line-through";
    }
    else{
        myTitle.style.textDecoration="none";
    }

    let index =todoList.findIndex( e => e.id === todoId);

    if(todoList[index].isChecked === true){
        todoList[index].isChecked =false;
    }
    else{
        todoList[index].isChecked =true; 
    }

}

function onDeltTodo(todoId){

    let myTodo = document.getElementById(todoId);
    rootEl.removeChild(myTodo);

    let id=parseInt(todoId.slice(4));
    todoList=todoList.filter(todo => todo.id !== id);
    onSaveTodo();
}

function createAndAppendTodo(todo) {

    let checkboxId = "checkbox" + todo.id;
    let titleId="title" + todo.id;
    let todoId= "todo" + todo.id;

    let listItem = document.createElement("li");
    listItem.classList.add("list-cont");
    listItem.id = todoId;
    rootEl.appendChild(listItem);

    let checkBoxEl = document.createElement("input");
    checkBoxEl.type = "checkbox";
    checkBoxEl.id = checkboxId;
    if( todo.isChecked === true){
        checkBoxEl.checked =true;
    }
    checkBoxEl.onclick= function(){
        onStatusChange(titleId,checkboxId);
    }
    listItem.appendChild(checkBoxEl);

    let labelEl = document.createElement("label");
    labelEl.classList.add("label-cont");
    labelEl.htmlFor = checkboxId;
    listItem.appendChild(labelEl);

    let titleEl = document.createElement("h4");
    titleEl.textContent = todo.title;
    titleEl.id=titleId;
    if(todo.isChecked === true){
        titleEl.style.textDecoration = "line-through";
    }
    labelEl.appendChild(titleEl);

    let btnEl = document.createElement("button");
    btnEl.classList.add("my-btn");
    btnEl.onclick= function(){
        onDeltTodo(todoId);
    }
    labelEl.appendChild(btnEl);

    let dltIcon = document.createElement("i");
    dltIcon.classList.add("fa-solid", "fa-trash", "fa-beat");
    dltIcon.style.color = "white";
    btnEl.appendChild(dltIcon);
}

for (each of todoList) {

    createAndAppendTodo(each);
}

function onAddTodo() {

    let userVal = userInEl.value;
    let uniqueId = todoList.length + 1;

    if (userVal === "") {
        errorMsgEl.textContent = "Please Provide valid input";
    }
    else {
        errorMsgEl.textContent = "";


        let newTodo = {

            id: uniqueId,
            title: userVal,
            isChecked: false,
        }

        createAndAppendTodo(newTodo);

        todoList.push(newTodo);
    }
    userInEl.value = "";

}

function onSaveTodo(){

    let strTodolist = JSON.stringify(todoList);
    localStorage.setItem("todoList",strTodolist);
}