

const USERS_DB = JSON.parse(localStorage.getItem("users")) || [];
const TODOS_DB = JSON.parse(localStorage.getItem("todos")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;



function saveData() {
  localStorage.setItem("users", JSON.stringify(USERS_DB));
  localStorage.setItem("todos", JSON.stringify(TODOS_DB));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
}



function apiFetch(url, method = "GET", body = null) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        
        if (url === "/register" && method === "POST") {
          const { username, password } = body;

          const exist = USERS_DB.find(u => u.username === username);
          if (exist) return reject(new Error("User đã tồn tại"));

          const newUser = { id: Date.now(), username, password };
          USERS_DB.push(newUser);
          saveData();

          return resolve({ json: async () => ({ message: "Đăng ký thành công" }) });
        }

        
        if (url === "/login" && method === "POST") {
          const { username, password } = body;

          const user = USERS_DB.find(
            u => u.username === username && u.password === password
          );

          if (!user) return reject(new Error("Sai tài khoản hoặc mật khẩu"));

          currentUser = user;
          saveData();

          return resolve({
            json: async () => ({
              message: "Đăng nhập thành công",
              user
            })
          });
        }

        
        if (url === "/logout" && method === "POST") {
          currentUser = null;
          saveData();
          return resolve({ json: async () => ({ message: "Đã đăng xuất" }) });
        }

       
        if (url === "/todos" && method === "GET") {
          if (!currentUser) return reject(new Error("Chưa đăng nhập"));

          const userTodos = TODOS_DB.filter(t => t.userId === currentUser.id);
          return resolve({ json: async () => userTodos });
        }

        
        if (url === "/todos" && method === "POST") {
          if (!currentUser) return reject(new Error("Chưa đăng nhập"));

          const newTodo = {
            id: Date.now(),
            task: body.task,
            done: false,
            userId: currentUser.id
          };

          TODOS_DB.push(newTodo);
          saveData();

          return resolve({ json: async () => newTodo });
        }

        
        const match = url.match(/^\/todos\/(\d+)$/);
        if (match) {
          const id = Number(match[1]);
          const todo = TODOS_DB.find(t => t.id === id);

          if (!todo) return reject(new Error("Không tìm thấy"));
          if (!currentUser || todo.userId !== currentUser.id)
            return reject(new Error("Không có quyền"));

          if (method === "PUT") {
            todo.done = !todo.done;
            saveData();
            return resolve({ json: async () => todo });
          }

          if (method === "DELETE") {
            const index = TODOS_DB.findIndex(t => t.id === id);
            TODOS_DB.splice(index, 1);
            saveData();
            return resolve({ json: async () => ({ message: "Đã xoá" }) });
          }
        }

        reject(new Error("Endpoint không tồn tại"));
      } catch (e) {
        reject(e);
      }
    }, 300);
  });
}



async function register() {
  const username = document.getElementById("reg-user").value;
  const password = document.getElementById("reg-pass").value;

  try {
    const res = await apiFetch("/register", "POST", { username, password });
    const data = await res.json();
    alert(data.message);
  } catch (err) {
    alert(err.message);
  }
}

async function login() {
  const username = document.getElementById("log-user").value;
  const password = document.getElementById("log-pass").value;

  try {
    const res = await apiFetch("/login", "POST", { username, password });
    const data = await res.json();

    alert("Xin chào " + data.user.username);
    loadTodos();
  } catch (err) {
    alert(err.message);
  }
}

async function logout() {
  await apiFetch("/logout", "POST");
  document.getElementById("todo-list").innerHTML = "";
  alert("Đã đăng xuất");
}

// =====================
// 5) TODO UI

async function loadTodos() {
  try {
    const res = await apiFetch("/todos");
    const todos = await res.json();
    renderTodos(todos);
  } catch (err) {
    document.getElementById("todo-list").innerHTML =
      `<p style="color:red">${err.message}</p>`;
  }
}

function renderTodos(todos) {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  todos.forEach(todo => {
    const div = document.createElement("div");

    div.innerHTML = `
      <span style="text-decoration:${todo.done ? "line-through" : "none"}">
        ${todo.task}
      </span>
      <button onclick="toggleTodo(${todo.id})">✔</button>
      <button onclick="deleteTodo(${todo.id})">❌</button>
    `;

    list.appendChild(div);
  });
}

async function addTodo() {
  const input = document.getElementById("todo-input");
  const task = input.value;

  if (!task) return;

  await apiFetch("/todos", "POST", { task });
  input.value = "";
  loadTodos();
}

async function toggleTodo(id) {
  await apiFetch(`/todos/${id}`, "PUT");
  loadTodos();
}

async function deleteTodo(id) {
  await apiFetch(`/todos/${id}`, "DELETE");
  loadTodos();
}



if (currentUser) {
  alert("Welcome back " + currentUser.username);
  loadTodos();
}