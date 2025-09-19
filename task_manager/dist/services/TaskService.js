export class TaskService {
    constructor() {
        this.tasks = [];
        this.loadTasks();
    }
    addTask(task) {
        this.tasks.push(task);
        this.saveTasks();
    }
    getTasks() {
        return this.tasks;
    }
    toggleCompleted(idTask) {
        this.tasks = this.tasks.map(task => task.idTask === idTask ? Object.assign(Object.assign({}, task), { completed: !task.completed }) : task);
        this.saveTasks();
    }
    updateTask(updatedTask) {
        this.tasks = this.tasks.map(task => task.idTask === updatedTask.idTask ? updatedTask : task);
        this.saveTasks();
    }
    deleteTask(idTask) {
        this.tasks = this.tasks.filter(task => task.idTask !== idTask);
        this.saveTasks();
    }
    saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }
    loadTasks() {
        const data = localStorage.getItem("tasks");
        if (data)
            this.tasks = JSON.parse(data);
    }
}
//# sourceMappingURL=TaskService.js.map