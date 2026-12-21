import { createPortal } from "react-dom";
import { useState } from "react";
import styled from "styled-components"
import { ModalOverlay, TaskModal, ModalCloseButton } from "./modalStyles.js"

const DetailsLayout = styled.div`
  display: flex;
  gap: 24px;
`

const DetailsMain = styled.div`
  flex-grow: 1;
`

const DetailsProperties = styled.div`
  display: flex;
  flex-direction: column;
  width: 180px;
`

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
        <ModalOverlay onClick={props.onClose}>
            <TaskModal onClick={event => event.stopPropagation()}>
                <ModalCloseButton onClick={props.onClose}>✕</ModalCloseButton>
                <DetailsLayout>
                    <DetailsMain>
                        <p>Task-{props.task.id}</p>
                        <label>
                            <input type="text" value={title} onChange={handleTitleChange}></input>
                        </label>
                        <label>
                            <textarea value={description} onChange={handleDescriptionChange}></textarea>
                        </label>
                    </DetailsMain>
                    <DetailsProperties>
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
                    </DetailsProperties>
                </DetailsLayout>
            </TaskModal>
        </ModalOverlay>,
        document.body
    )
}
