import { useState } from "react"
import { createPortal } from "react-dom"

export default function TaskForm(props) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [deadline, setDeadline] = useState('')
    const [priority, setPriority] = useState('None')
    const [status, setStatus] = useState(props.initStatus)

    function handleTitleChange(event) {
        setTitle(event.target.value)
    }

    function handleDescriptionChange(event) {
        setDescription(event.target.value)
    }

    function handleDeadlineChange(event) {
        setDeadline(event.target.value)
    }

    function handlePriorityChange(event) {
        setPriority(event.target.value)
    }

    function handleStatusChange(event) {
        setStatus(event.target.value)
    }

    function handleAdd() {
        if (title.trim() === "") {
            alert("Enter a title. Title is required")
            return
        }
        props.onAdd({
            title: title,
            description: description,
            deadline: deadline,
            priority: priority,
            status: status,
        })
    }

    return createPortal(
    <div className="modal-overlay" onClick={props.onClose}>
        <section className="task-modal task-form" onClick={event => event.stopPropagation()}>
            <button onClick={props.onClose} className="task-modal__close">✕</button>
            <h2>New issue</h2>
            <label>
                Title
                <input type="text" value={title} onChange={handleTitleChange}></input>
            </label>
            <label>
                Description
                <textarea value={description} onChange={handleDescriptionChange}></textarea>
            </label>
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
            <div className="task-form__actions">
                <button onClick={handleAdd} className="task-form__add-button">Add</button>
            </div>
        </section>
    </div>,
    document.body
    )
}
