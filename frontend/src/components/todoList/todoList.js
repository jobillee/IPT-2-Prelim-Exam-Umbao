import { getTodos, completeTodo } from "../../api/todoApi";
import "./todoList.css";

export async function renderTodoList() {
    const container = document.createElement("div");
    container.className = "todo-list";

    const todos = await getTodos();

    container.innerHTML = `
    <table border="1" cellpadding="8">
    <tr><th>Todo</th><th>Status</th><th>Action</th></tr>
    ${todos
        .map(
            (t) => `

    <tr>
            <td>${t.text}</td>
            <td>${t.completed ? "Done" : "pending"}</td>
            <td>
                ${!t.completed ? '<button data-id="${t.id} ">complete</button>' 
                    : ""
                }
            </td>
    </tr>
    `
            )
            .join("") }
    </table>
    `;

    container.querrySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", async () => {
            await completeTodo(number(btn.dataset.id));
            const event = new Event ("todosUpdated");
            document.dispatchEvent(event);
        });
    });
    return container;
}