import { TaskService } from "./services/TaskService.js";
import { TaskUI } from "./ui/TaskUI.js";
const taskService = new TaskService();
const taskUI = new TaskUI(taskService);
const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const newTask = {
        idTask: Date.now(),
        title: titleInput.value,
        description: descInput.value,
        completed: false
    };
    taskService.addTask(newTask);
    taskUI.renderTasks();
    form.reset();
});
//# sourceMappingURL=main.js.map