import { useState } from 'react'
import styled from 'styled-components'
import Board from './components/Board.jsx'
import TaskForm from './components/TaskForm.jsx'
import { useTasks, useAddTask, useUpdateTask } from './data/hooks/useTasks.js'
import TaskDetails from './components/TaskDetails.jsx'

const Page = styled.main`
  height: 100vh;
  box-sizing: border-box;
  background-color: rgb(18, 18, 19);
  color: whitesmoke;
  display: flex;
  flex-direction: column;
  padding: 15px;
`

const PageHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const NewIssueButton = styled.button`
  background-color: rgba(0, 0, 0, 0);
  color: rgb(138, 138, 138);
  padding: 6px 10px;
  border-radius: 40px;
  border: none;
  cursor: pointer;
  font-size: 15px;

  &:hover {
    background-color: rgb(35, 35, 35);
    color: white;
  }
`

export default function App() {
  const tasksQuery = useTasks()
  const addTaskMutation = useAddTask()
  const updateTaskMutation = useUpdateTask()
  const tasks = tasksQuery.data || []

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState(null)
  const [selectedStatus, setSelectedStatus] = useState("Backlog")

  {/* Form actions */}
  function openTaskForm(status) {
    setSelectedStatus(status)
    setIsFormOpen(true)
  }
  function closeTaskForm() {
    setIsFormOpen(false)
  }
  function addTask(task) {
    addTaskMutation.mutate(task, { onSuccess: closeTaskForm })
  }

  {/* Task actions */}
  function openTaskDetails(task) {
    setSelectedTask(task)
  }
  function closeTaskDetails() {
    setSelectedTask(null)
  }
  function onPriorityChange(id, newPriority) {
    updateTaskMutation.mutate({id: id, changes: {priority: newPriority}})
  } 
  function onDeadlineChange(id, newDeadline) {
    updateTaskMutation.mutate({id: id, changes: {deadline: newDeadline}})
  }
  function onStatusChange(id, newStatus) {
    updateTaskMutation.mutate({id: id, changes: {status: newStatus}})
  }
  function onTitleChange(id, newTitle) {
    updateTaskMutation.mutate({id: id, changes: {title: newTitle}})
  }
  function onDescriptionChange(id, description) {
    updateTaskMutation.mutate({id: id, changes: {description: description}})
  }

  return <Page>
    <PageHeader>
      <h1>Kanban board</h1>
      <NewIssueButton onClick={() => openTaskForm("Backlog")}>+ New Issue</NewIssueButton>
    </PageHeader>
    <Board 
      tasks={tasks} 
      onOpenTaskForm={openTaskForm}
      onTaskClick={openTaskDetails}
      onStatusChange={onStatusChange}
      onPriorityChange={onPriorityChange} >
    </Board>
    {isFormOpen && 
      <TaskForm 
        initStatus={selectedStatus}
        onClose={closeTaskForm} 
        onAdd={addTask}>
      </TaskForm>}
    {selectedTask && 
      <TaskDetails 
        task={selectedTask} 
        onClose={closeTaskDetails} 
        onPriorityChange={onPriorityChange} 
        onDeadlineChange={onDeadlineChange} 
        onStatusChange={onStatusChange}
        onTitleChange={onTitleChange}
        onDescriptionChange={onDescriptionChange}>
      </TaskDetails>}
  </Page>
}
