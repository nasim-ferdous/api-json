const loadTodo = () => {
  const url = "https://jsonplaceholder.typicode.com/todos";
  fetch(url)
    .then((response) => response.json())
    .then((json) => displayTodo(json));
};

// {
//     "userId": 10,
//     "id": 189,
//     "title": "culpa eius et voluptatem et",
//     "completed": true
// }

const displayTodo = (todos) => {
  // 1 = get the container
  const todoContainer = document.getElementById("todo-container");
  //   console.log(todos);
  todos.forEach((todo) => {
    // 2 = create the element
    const todoCard = document.createElement("div");
    todoCard.innerHTML = `
            <div class="todo-card">
            <p>${
              todo.completed === true
                ? `<i class="fa-solid fa-square-check"></i>`
                : `<i class="fa-regular fa-square-check"></i>`
            } </p>
            <h4>${todo.title}</h4>
            
            </div> 
    `;
    todoContainer.appendChild(todoCard);
  });
};

loadTodo();
