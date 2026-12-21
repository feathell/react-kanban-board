import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getTasks, saveTasks } from '../../services/localStorage.js'

export function useTasks() {
    return useQuery({
        queryKey: ['tasks'],
        queryFn: getTasks
    })
}

export function useAddTask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async function (task) {
            const tasks = getTasks()
            const newTask = {
                id: tasks.length + 1,
                title: task.title,
                description: task.description,
                deadline: task.deadline,
                priority: task.priority,
                status: task.status,
            }

            saveTasks(tasks.concat([newTask]))
        },
        onSuccess: function () {
            return queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    })
}

export function useUpdateTask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async function (update) {
            const tasks = getTasks()
            
            const updatedTasks = tasks.map(function (task) {
                if (task.id === update.id) {
                    return { ...task, ...update.changes}
                }

                return task
            })

            saveTasks(updatedTasks)
        },
        onSuccess: function () {
            return queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    })
}