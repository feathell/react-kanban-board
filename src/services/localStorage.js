export function saveTasks(tasks) {
    let tasksText = JSON.stringify(tasks)
    localStorage.setItem("kanban-tasks-list", tasksText)
}

export function getTasks() {
    return JSON.parse(localStorage.getItem("kanban-tasks-list") || "[]")
}