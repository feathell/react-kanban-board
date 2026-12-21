import { useState } from 'react'
import Board from './components/Board.jsx'
import TaskForm from './components/TaskForm.jsx'
import { useTasks, useAddTask, useUpdateTask } from './data/hooks/useTasks.js'
import TaskDetails from './components/TaskDetails.jsx'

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

  return <main className="page"> 
    <header> 
      <h1>Kanban board</h1>
      <button className="page__add-issue-button" onClick={() => openTaskForm("Backlog")}>+ New Issue</button>
    </header>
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
  </main>
}
