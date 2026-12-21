import { useState } from "react"
import styled from "styled-components"

const Card = styled.div`
  width: 100%;
  box-sizing: border-box;
  padding: 13px;
  margin-bottom: 8px;
  background-color: rgb(26, 26, 26);
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  flex-direction: column;

  &:hover {
    background-color: rgb(33, 34, 35);
    cursor: pointer;
  }
`

const TaskId = styled.span`
  color: rgb(120, 120, 120);
  font-size: 13px;
  padding: 0px 4px;
`

const CardSelect = styled.select`
  cursor: pointer;
  margin-right: 7px;
  background-color: rgba(0, 0, 0, 0);
  color: whitesmoke;
  border: none;
  border-radius: 5px;
  appearance: none;
  field-sizing: content;
  padding: 2px 6px;

  &:hover {
    background-color: rgb(129, 131, 133);
  }
`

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

    return <Card onClick={handleClick}>
        <TaskId>TASK-{props.task.id}</TaskId>
        <div>
            <label onClick={event => event.stopPropagation()}>
                <CardSelect value={status} onChange={handleStatusChange}>
                    <option value="Backlog">Backlog</option>
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                </CardSelect>
            </label>
            <span>{props.task.title}</span>
        </div>
        <div>
            <label>
                <CardSelect value={priority} onChange={handlePriorityChange} onClick={event => event.stopPropagation()}>
                    <option value="None">None</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </CardSelect>
            </label>
            {props.task.deadline && <span>{props.task.deadline}</span>}
        </div>
    </Card>
}
