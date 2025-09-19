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
            // Élément de la tâche (list-group-item Bootstrap)
            const li = document.createElement("li");
            li.className = `list-group-item d-flex justify-content-between align-items-center 
        ${task.completed ? "text-decoration-line-through text-muted" : ""}`;
            // Texte de la tâche
            const span = document.createElement("span");
            span.textContent = `${task.title} - ${task.description}`;
            li.appendChild(span);
            // Groupe de boutons
            const btnGroup = document.createElement("div");
            // Bouton Modifier
            const editBtn = document.createElement("button");
            editBtn.textContent = "Modifier";
            editBtn.className = "btn btn-sm btn-warning me-2";
            editBtn.onclick = () => {
                const newTitle = prompt("Nouveau titre :", task.title);
                const newDesc = prompt("Nouvelle description :", task.description);
                if (newTitle !== null && newDesc !== null) {
                    this.taskService.updateTask(Object.assign(Object.assign({}, task), { title: newTitle, description: newDesc }));
                    this.renderTasks();
                }
            };
            // Bouton Terminer / Annuler
            const toggleBtn = document.createElement("button");
            toggleBtn.textContent = task.completed ? "Annuler" : "Terminer";
            toggleBtn.className = "btn btn-sm btn-success me-2";
            toggleBtn.onclick = () => {
                this.taskService.toggleCompleted(task.idTask);
                this.renderTasks();
            };
            // Bouton Supprimer
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Supprimer";
            deleteBtn.className = "btn btn-sm btn-danger";
            deleteBtn.onclick = () => {
                this.taskService.deleteTask(task.idTask);
                this.renderTasks();
            };
            // Ajout des boutons dans le groupe
            btnGroup.appendChild(editBtn);
            btnGroup.appendChild(toggleBtn);
            btnGroup.appendChild(deleteBtn);
            // Ajout du groupe et de la tâche
            li.appendChild(btnGroup);
            this.taskList.appendChild(li);
        });
    }
}
//# sourceMappingURL=TaskUI.js.map