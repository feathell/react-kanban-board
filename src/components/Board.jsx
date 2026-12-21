import TaskCard from "./TaskCard"

export default function Board(props) {
    function getTasksByStatus(status) {
        return props.tasks.filter(task => task.status === status)
    }

    function renderTask(task) {
        return <TaskCard 
            key={task.id} 
            task={task} 
            onTaskClick={props.onTaskClick}
            onStatusChange={props.onStatusChange}
            onPriorityChange={props.onPriorityChange} >
            </TaskCard>
    }

    return <div className="board">
        <section className="board__column">
            <div className="board__column-header">
                <h2>
                    <img src="/status-icons/backlog.png" alt="" width="16" height="16" />
                    Backlog
                    <span className="board__tasks-count">{getTasksByStatus('Backlog').length}</span>
                </h2>
                <button type="button" className="board__add-issue-button" onClick={() => props.onOpenTaskForm("Backlog")}>+</button>
            </div>
            <div className="board__column-tasks">
                {getTasksByStatus('Backlog').map(renderTask)}
            </div>
        </section>
        <section className="board__column">
            <div className="board__column-header">
                <h2>
                    <img src="/status-icons/todo.png" alt="" width="16" height="16" />
                    Todo
                    <span className="board__tasks-count">{getTasksByStatus('Todo').length}</span>
                </h2>
                <button type="button" className="board__add-issue-button" onClick={() => props.onOpenTaskForm("Todo")}>+</button>
            </div>
            <div className="board__column-tasks">
                {getTasksByStatus('Todo').map(renderTask)}
            </div>
        </section>
        <section className="board__column">
            <div className="board__column-header">
                <h2>
                    <img src="/status-icons/in-progress.png" alt="" width="16" height="16" />
                    In Progress
                    <span className="board__tasks-count">{getTasksByStatus('In Progress').length}</span>
                </h2>
                <button type="button" className="board__add-issue-button" onClick={() => props.onOpenTaskForm("In Progress")}>+</button>
            </div>
            <div className="board__column-tasks">
                {getTasksByStatus('In Progress').map(renderTask)}
            </div>
        </section>
        <section className="board__column">
            <div className="board__column-header">
                <h2>
                    <img src="/status-icons/done.png" alt="" width="16" height="16" />
                    Done
                    <span className="board__tasks-count">{getTasksByStatus('Done').length}</span>
                </h2>
                <button type="button" className="board__add-issue-button" onClick={() => props.onOpenTaskForm("Done")}>+</button>
            </div>
            <div className="board__column-tasks">
                {getTasksByStatus('Done').map(renderTask)}
            </div>
        </section>
    </div>
}