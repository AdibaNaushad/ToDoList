// let todoList=[
//     {item:  'Be Hydrated',
//          dueDate: '2025-09-05'},

//     {item: 'Go to cllg',
//          dueDate: '2025-09-05'}

// ]; //global variable

// displayItem();

// function addTodo() {
//     let inputElement = document.querySelector('#todo-input'); 
//     let dateElement = document.querySelector('#todo-date');
//     let todoItem = inputElement.value;
//     let tododate = dateElement.value;

//     let seeinerval = JSON.parse(localStorage.getItem(inputElement.value));
//     console.log(seeinerval);
    

    
    
//     todoList.push({item:todoItem,dueDate: tododate}); // add in end
//     inputElement.value = '';
//     dateElement.value ='';
//     displayItem();
// }

//     function displayItem() {
//         let containerElement = document.querySelector('.todo-container');

//         let newHtml = '';

//         for (let i = 0; i < todoList.length; i++) {

//             let item = todoList[i].item;
//             let dueDate = todoList[i].dueDate;

//             newHtml +=
//             `
//             <span>${item}</span>
//             <span>${dueDate}</span>
//             <button class="btn-delect" onclick="todoList.splice(${i},1);
//             displayItem();
//             "
//             > Delete </button>
            
//             `;
//             // displayElement.innerText = displayElement.innerText +   "\n" + todoList[i];
           
            
//         }

//         containerElement.innerHTML=newHtml;
        
//     }



// function changeTheme() {
//     let body = document.querySelector("body");

//     if (body.classList.contains("dark")) {
//         body.classList.remove("dark");
//     }
//     else {
//         body.classList.add("dark");
//     }
// }




// let themeButton = document.querySelector("#theme-toggle");

// themeButton.addEventListener("click", changeTheme);

let todoList = JSON.parse(localStorage.getItem("todoList")) || [
    { item: 'Be Hydrated', dueDate: '2025-09-05' },
    { item: 'Go to cllg', dueDate: '2025-09-05' }
]; // global variable, load from localStorage if exists

displayItem();

function addTodo() {
    let inputElement = document.querySelector('#todo-input');
    let dateElement = document.querySelector('#todo-date');
    let todoItem = inputElement.value;
    let tododate = dateElement.value;

    if (todoItem.trim() === "" || tododate === "") return; // prevent empty

    todoList.push({ item: todoItem, dueDate: tododate }); // add new todo
    inputElement.value = '';
    dateElement.value = '';

    //  Save updated list to localStorage
    localStorage.setItem("todoList", JSON.stringify(todoList));

    displayItem();
}

function displayItem() {
    let containerElement = document.querySelector('.todo-container');
    let newHtml = '';

    for (let i = 0; i < todoList.length; i++) {
        let item = todoList[i].item;
        let dueDate = todoList[i].dueDate;

        newHtml += `
            <span>${item}</span>
            <span>${dueDate}</span>
            <button class="btn-delect" onclick="deleteTodo(${i})">Delete</button>
            
        `;
    }

    containerElement.innerHTML = newHtml;
}

//  Separate delete function so we can update localStorage
function deleteTodo(index) {
    todoList.splice(index, 1);
    localStorage.setItem("todoList", JSON.stringify(todoList)); // save after delete
    displayItem();
}

function changeTheme() {
    let body = document.querySelector("body");
    if (body.classList.contains("dark")) {
        body.classList.remove("dark");
    }
    else {
        body.classList.add("dark");
    }
}
let themeButton = document.querySelector("#theme-toggle");
themeButton.addEventListener("click", changeTheme);
