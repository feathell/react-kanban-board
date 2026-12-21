import { useState } from "react"

export default function TaskCard(props) {
    const [status, setStatus] = useState(props.task.status)
    const priority = props.task.priority || 'None'

    function handleClick() {
        props.onTaskClick(props.task)
    }

    function handleStatusChange(event) {
        setStatus(event.target.value)
        props.onStatusChange(props.task.id, event.target.value)
    }

    function handlePriorityChange(event) {
        props.onPriorityChange(props.task.id, event.target.value)
    }

    return <div className="task-card" onClick={handleClick}>
        <span className="task-card__id">TASK-{props.task.id}</span>
        <div className="task-card__title">
            <label onClick={event => event.stopPropagation()} className="task-card__status">  
                <select value={status} onChange={handleStatusChange}>
                    <option value="Backlog">Backlog</option>
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                </select>
            </label>
            <span>{props.task.title}</span>
        </div>
        <div className="task-card__properties">
            <label>
                <select value={priority} onChange={handlePriorityChange} onClick={event => event.stopPropagation()}>
                    <option value="None">None</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </label>
            {props.task.deadline && <span>{props.task.deadline}</span>}
        </div>
    </div>
}
