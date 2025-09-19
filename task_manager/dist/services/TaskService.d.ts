import type { Task } from "../models/Task.js";
export declare class TaskService {
    private tasks;
    constructor();
    addTask(task: Task): void;
    getTasks(): Task[];
    toggleCompleted(idTask: number): void;
    updateTask(updatedTask: Task): void;
    deleteTask(idTask: number): void;
    private saveTasks;
    private loadTasks;
}
//# sourceMappingURL=TaskService.d.ts.map