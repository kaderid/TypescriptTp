import type { Task } from "../models/Task.js";

export class TaskService {
  private tasks: Task[] = [];

  constructor() {
    this.loadTasks();
  }

  addTask(task: Task): void {
    this.tasks.push(task);
    this.saveTasks();
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  toggleCompleted(idTask: number): void {
    this.tasks = this.tasks.map(task =>
      task.idTask === idTask ? { ...task, completed: !task.completed } : task
    );
    this.saveTasks();
  }
  updateTask(updatedTask: Task): void {
  this.tasks = this.tasks.map(task =>
    task.idTask === updatedTask.idTask ? updatedTask : task
  );
  this.saveTasks();
}


  deleteTask(idTask: number): void {
    this.tasks = this.tasks.filter(task => task.idTask !== idTask);
    this.saveTasks();
  }

  private saveTasks(): void {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  private loadTasks(): void {
    const data = localStorage.getItem("tasks");
    if (data) this.tasks = JSON.parse(data);
  }
}
