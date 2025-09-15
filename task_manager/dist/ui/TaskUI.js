import { TaskService } from "../services/TaskService.js";
export class TaskUI {
    constructor(taskService) {
        this.taskList = document.getElementById("taskList");
        this.taskService = taskService;
        this.renderTasks();
    }
    renderTasks() {
        this.taskList.innerHTML = "";
        const tasks = this.taskService.getTasks();
        tasks.forEach(task => {
            const li = document.createElement("li");
            li.textContent = `${task.title} - ${task.description}`;
            li.className = task.completed ? "completed" : "";
            const toggleBtn = document.createElement("button");
            toggleBtn.textContent = task.completed ? "Annuler" : "Terminer";
            toggleBtn.onclick = () => {
                this.taskService.toggleCompleted(task.idTask);
                this.renderTasks();
            };
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Supprimer";
            deleteBtn.onclick = () => {
                this.taskService.deleteTask(task.idTask);
                this.renderTasks();
            };
            li.appendChild(toggleBtn);
            li.appendChild(deleteBtn);
            this.taskList.appendChild(li);
        });
    }
}
//# sourceMappingURL=TaskUI.js.map