import "./styles.css";
impoprt { renderTodoForm } from "./components/todoForm/todoForm";
import { renderTodoList } from "./components/todoList/todoList";

async function renderTodos() {
    const app = document.getquerySelector("#app");
    app.innerHTML = "";
    app.appendChild(renderTodoForm());
    app.appendChild(await renderTodoList());
 
}
renderTodos();
document.addEventListener("todosUpdated", renderTodos);