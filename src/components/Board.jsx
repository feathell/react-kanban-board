import styled from "styled-components"
import TaskCard from "./TaskCard"

const BoardLayout = styled.div`
  display: flex;
  gap: 15px;
  flex-grow: 1;
  min-height: 0;
`

const BoardColumn = styled.section`
  flex-basis: 0;
  flex-grow: 1;
  background-color: rgb(14, 14, 16);
  padding: 10px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
`

const ColumnHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  & img {
    margin-right: 5px;
  }
`

const TasksCount = styled.span`
  margin-left: 5px;
  color: rgb(138, 138, 138);
`

const ColumnAddButton = styled.button`
  display: flex;
  background-color: rgba(0, 0, 0, 0);
  padding: 5px 10px;
  border-radius: 40px;
  color: rgb(138, 138, 138);
  border: none;

  &:hover {
    background-color: rgb(35, 35, 35);
    color: white;
    cursor: pointer;
  }
`

const ColumnTasks = styled.div`
  flex-grow: 1;
  overflow-y: auto;
`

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

    return <BoardLayout>
        <BoardColumn>
            <ColumnHeader>
                <h2>
                    <img src="/status-icons/backlog.png" alt="" width="16" height="16" />
                    Backlog
                    <TasksCount>{getTasksByStatus('Backlog').length}</TasksCount>
                </h2>
                <ColumnAddButton type="button" onClick={() => props.onOpenTaskForm("Backlog")}>+</ColumnAddButton>
            </ColumnHeader>
            <ColumnTasks>
                {getTasksByStatus('Backlog').map(renderTask)}
            </ColumnTasks>
        </BoardColumn>
        <BoardColumn>
            <ColumnHeader>
                <h2>
                    <img src="/status-icons/todo.png" alt="" width="16" height="16" />
                    Todo
                    <TasksCount>{getTasksByStatus('Todo').length}</TasksCount>
                </h2>
                <ColumnAddButton type="button" onClick={() => props.onOpenTaskForm("Todo")}>+</ColumnAddButton>
            </ColumnHeader>
            <ColumnTasks>
                {getTasksByStatus('Todo').map(renderTask)}
            </ColumnTasks>
        </BoardColumn>
        <BoardColumn>
            <ColumnHeader>
                <h2>
                    <img src="/status-icons/in-progress.png" alt="" width="16" height="16" />
                    In Progress
                    <TasksCount>{getTasksByStatus('In Progress').length}</TasksCount>
                </h2>
                <ColumnAddButton type="button" onClick={() => props.onOpenTaskForm("In Progress")}>+</ColumnAddButton>
            </ColumnHeader>
            <ColumnTasks>
                {getTasksByStatus('In Progress').map(renderTask)}
            </ColumnTasks>
        </BoardColumn>
        <BoardColumn>
            <ColumnHeader>
                <h2>
                    <img src="/status-icons/done.png" alt="" width="16" height="16" />
                    Done
                    <TasksCount>{getTasksByStatus('Done').length}</TasksCount>
                </h2>
                <ColumnAddButton type="button" onClick={() => props.onOpenTaskForm("Done")}>+</ColumnAddButton>
            </ColumnHeader>
            <ColumnTasks>
                {getTasksByStatus('Done').map(renderTask)}
            </ColumnTasks>
        </BoardColumn>
    </BoardLayout>
}
