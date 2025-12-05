//alada kore ekta li create element die banai rakhtesi er parameter help nie

function incompleteTask(todoTitle) {
    const listItem = document.createElement("li");
    listItem.classList.add("item");

    const inputItem = document.createElement("input");
    inputItem.setAttribute("type", "checkbox")

    const labelItem = document.createElement("label");
    labelItem.innerText = todoTitle;

    listItem.append(inputItem, labelItem);

    return listItem;
    
}

function completedTask(todoTitle) {
    const listItem = document.createElement("li");
    listItem.classList.add("item");

    const button = document.createElement("button");
    button.classList.add("delete");
    button.innerText = "Delete";

    listItem.append(todoTitle, " ", button);
    return listItem;
}

const addTodoForm = document.querySelector("form");

addTodoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const todoTitle = document.getElementById("new-task").value;
    const incompleteTaskTitle = incompleteTask(todoTitle);

    document.querySelector("#items").appendChild(incompleteTaskTitle);
    addTodoForm.reset();
})

// prothom event listener ta checkbox er jonno jeta incomplete theke complete e niye jabe
// sheta neoar jonn checkbox ta nie tar parent element er inner text nie completedTask function e pathai dibe 
// aita closest diyeo kora possible
// tarpor sei completedTask function theke je li element ta asbe sheta completed task er ul er moddhe append korbe
document.addEventListener("click", (e) => {
    if (e.target.matches("input[type='checkbox']")) {

        const todoTitle = e.target.parentElement.querySelector("label").innerText;
        const completedTaskTitle = completedTask(todoTitle);

        document.querySelector(".completed-task").appendChild(completedTaskTitle);
        e.target.parentElement.remove();
    }
});


document.addEventListener("click", (e) => {
    if(e.target.matches(".delete")) {
        e.target.parentElement.remove();
    }
})

