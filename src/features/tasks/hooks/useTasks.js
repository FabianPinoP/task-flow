import { useState, useMemo } from "react"
import { loadTasks, saveTasks } from "../storage"
import { isValidTaskText, trimText } from "@/lib/validation"

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  function addTask(text) {
    if (!isValidTaskText(text)) return
    const newTask = {
      id: crypto.randomUUID(),
      text: trimText(text),
      completed: false,
      createdAt: new Date().toISOString(),
    }
    const updated = [newTask, ...tasks]
    setTasks(updated)
    saveTasks(updated)
  }

  function toggleTask(id) {
    const updated = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
    setTasks(updated)
    saveTasks(updated)
  }

  function deleteTask(id) {
    const updated = tasks.filter(task => task.id !== id)
    setTasks(updated)
    saveTasks(updated)
  }

  function updateTask(id, newText) {
    if (!isValidTaskText(newText)) return
    const updated = tasks.map(task =>
      task.id === id ? { ...task, text: trimText(newText) } : task
    )
    setTasks(updated)
    saveTasks(updated)
  }

  function clearCompleted() {
    const updated = tasks.filter(task => !task.completed)
    setTasks(updated)
    saveTasks(updated)
  }

  const pending = useMemo(() => tasks.filter(t => !t.completed).length, [tasks])
  const completed = useMemo(() => tasks.filter(t => t.completed).length, [tasks])

  return { tasks, addTask, toggleTask, updateTask, deleteTask, clearCompleted, pending, completed }
}
