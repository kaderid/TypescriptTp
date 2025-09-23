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
            // Création de la card Bootstrap
            const card = document.createElement("div");
            card.className = "card mb-2 shadow-sm";
            const cardBody = document.createElement("div");
            cardBody.className = "card-body d-flex justify-content-between align-items-center";
            // Partie texte
            const content = document.createElement("div");
            const title = document.createElement("h5");
            title.className = `card-title ${task.completed ? "text-decoration-line-through text-muted" : ""}`;
            title.textContent = task.title;
            const desc = document.createElement("p");
            desc.className = "card-text text-muted";
            desc.textContent = task.description;
            content.appendChild(title);
            content.appendChild(desc);
            // Groupe de boutons
            const btnGroup = document.createElement("div");
            // Bouton Modifier
            const editBtn = document.createElement("button");
            editBtn.textContent = "Modifier";
            editBtn.className = "btn btn-sm btn-warning me-2";
            editBtn.onclick = () => {
                this.startEditMode(card, task);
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
            // Ajout des boutons au groupe
            btnGroup.appendChild(editBtn);
            btnGroup.appendChild(toggleBtn);
            btnGroup.appendChild(deleteBtn);
            // Ajout des éléments à la card
            cardBody.appendChild(content);
            cardBody.appendChild(btnGroup);
            card.appendChild(cardBody);
            // Ajout de la card à la liste
            this.taskList.appendChild(card);
        });
    }
    startEditMode(card, task) {
        card.innerHTML = ""; // On vide la card pour insérer les champs
        const cardBody = document.createElement("div");
        cardBody.className = "card-body";
        // Champ titre
        const titleInput = document.createElement("input");
        titleInput.type = "text";
        titleInput.value = task.title;
        titleInput.className = "form-control mb-2";
        // Champ description compact
        const descInput = document.createElement("textarea");
        descInput.value = task.description;
        descInput.className = "form-control mb-2";
        descInput.rows = 2; // hauteur réduite
        // Bouton Enregistrer
        const saveBtn = document.createElement("button");
        saveBtn.textContent = "Enregistrer";
        saveBtn.className = "btn btn-sm btn-primary me-2";
        saveBtn.onclick = () => {
            this.taskService.updateTask(Object.assign(Object.assign({}, task), { title: titleInput.value, description: descInput.value }));
            this.renderTasks();
        };
        // Bouton Annuler
        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Annuler";
        cancelBtn.className = "btn btn-sm btn-secondary";
        cancelBtn.onclick = () => {
            this.renderTasks();
        };
        // Ajout des champs et boutons dans la card
        cardBody.appendChild(titleInput);
        cardBody.appendChild(descInput);
        cardBody.appendChild(saveBtn);
        cardBody.appendChild(cancelBtn);
        card.appendChild(cardBody);
    }
}
//# sourceMappingURL=TaskUI.js.map