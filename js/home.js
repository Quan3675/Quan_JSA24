loadTodos();

  function addTodo(){

    const input =
      document.getElementById("todo-input");

    const todoText =
      input.value.trim();

    if(todoText === ""){

      alert("Vui lòng nhập công việc");

      return;
    }

    let todos =
      JSON.parse(localStorage.getItem("todos")) || [];

    todos.push(todoText);

    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );

    input.value = "";

    loadTodos();
  }

  function loadTodos(){

    const todoList =
      document.getElementById("todo-list");

    todoList.innerHTML = "";

    let todos =
      JSON.parse(localStorage.getItem("todos")) || [];

    todos.forEach((todo,index)=>{

      const todoItem =
        document.createElement("div");

      todoItem.className = "todo-item";

      todoItem.innerHTML = `

        <span>${todo}</span>

        <div class="todo-actions">

          <button
            class="edit-btn"
            onclick="editTodo(${index})"
          >
            Sửa
          </button>

          <button
            class="delete-btn"
            onclick="deleteTodo(${index})"
          >
            Xóa
          </button>

        </div>

      `;

      todoList.appendChild(todoItem);

    });
  }

  function deleteTodo(index){

    let todos =
      JSON.parse(localStorage.getItem("todos")) || [];

    todos.splice(index,1);

    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );

    loadTodos();
  }

  function editTodo(index){

    let todos =
      JSON.parse(localStorage.getItem("todos")) || [];

    const newTodo =
      prompt(
        "Sửa công việc:",
        todos[index]
      );

    if(newTodo !== null && newTodo.trim() !== ""){

      todos[index] = newTodo;

      localStorage.setItem(
        "todos",
        JSON.stringify(todos)
      );

      loadTodos();
    }
  }

  function logout(){

    alert("Đăng xuất thành công");

    window.location.href = "login.html";
  }