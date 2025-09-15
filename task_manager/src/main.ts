import type { Task } from "./models/Task.js";
import { TaskService } from "./services/TaskService.js";
import { TaskUI } from "./ui/TaskUI.js";

const taskService = new TaskService();
const taskUI = new TaskUI(taskService);

const form = document.getElementById("taskForm") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const descInput = document.getElementById("description") as HTMLTextAreaElement;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const newTask: Task = {
    idTask: Date.now(),
    title: titleInput.value,
    description: descInput.value,
    completed: false
  };

  taskService.addTask(newTask);
  taskUI.renderTasks();
  form.reset();
});


