import { createPortal } from "react-dom";
import { useState } from "react";

export default function TaskDetails(props) {
    const [priority, setPriority] = useState(props.task.priority || 'None')
    const [deadline, setDeadline] = useState(props.task.deadline || "")
    const [status, setStatus] = useState(props.task.status)
    const [title, setTitle] = useState(props.task.title)
    const [description, setDescription] = useState(props.task.description || "")

    function handlePriorityChange(event) {
        setPriority(event.target.value)
        props.onPriorityChange(props.task.id, event.target.value)
    }

    function handleDeadlineChange(event) {
        setDeadline(event.target.value)
        props.onDeadlineChange(props.task.id, event.target.value)
    }

    function handleStatusChange(event) {
        setStatus(event.target.value)
        props.onStatusChange(props.task.id, event.target.value)
    }

    function handleTitleChange(event) {
        if (event.target.value.trim() === "") {
            alert("Enter the title. Title is required")
            return
        }
        setTitle(event.target.value)
        props.onTitleChange(props.task.id, event.target.value)
    }

    function handleDescriptionChange(event) {
        setDescription(event.target.value)
        props.onDescriptionChange(props.task.id, event.target.value)
    }

    return createPortal(
        <div className="modal-overlay" onClick={props.onClose}>
            <section className="task-modal" onClick={event => event.stopPropagation()}>
                <button onClick={props.onClose} className="task-modal__close">✕</button>
                <div className="task-modal__details-layout">
                    <div className="task-modal__details-main">
                        <p>Task-{props.task.id}</p>
                        <label>
                            <input type="text" value={title} onChange={handleTitleChange}></input>
                        </label>
                        <label>
                            <textarea value={description} onChange={handleDescriptionChange}></textarea>
                        </label>
                    </div>
                    <div className="task-modal__properties">
                        <h5>Properties</h5>
                        <label>
                            Status
                            <select value={status} onChange={handleStatusChange}>
                                <option value="Backlog">Backlog</option>
                                <option value="Todo">Todo</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Done">Done</option>
                            </select>
                        </label>
                        <label>
                            Deadline date
                            <input type="date" value={deadline} onChange={handleDeadlineChange}></input>
                        </label>
                        <label>
                            Priority
                            <select value={priority} onChange={handlePriorityChange}>
                                <option value="None">None</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </label>
                    </div>
                </div>
            </section>
        </div>,
        document.body
    )
}
