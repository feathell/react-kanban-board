import { useState } from "react"
import { createPortal } from "react-dom"
import styled from "styled-components"
import { ModalOverlay, TaskModal, ModalCloseButton } from "./modalStyles.js"

const FormModal = styled(TaskModal)`
  display: flex;
  flex-direction: column;
`

const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: auto;
`

const AddButton = styled.button`
  background-color: rgba(0, 0, 0, 0);
  border: none;
  border-radius: 5px;
  color: whitesmoke;
  padding: 7px;

  &:hover {
    background-color: rgb(120, 120, 120);
  }
`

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
    <ModalOverlay onClick={props.onClose}>
        <FormModal onClick={event => event.stopPropagation()}>
            <ModalCloseButton onClick={props.onClose}>✕</ModalCloseButton>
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
            <FormActions>
                <AddButton onClick={handleAdd}>Add</AddButton>
            </FormActions>
        </FormModal>
    </ModalOverlay>,
    document.body
    )
}
