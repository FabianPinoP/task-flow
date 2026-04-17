import { useState } from "react"

const STORAGE_KEY = "taskflow-tasks"

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  function addTask(text) {
    if (!text.trim()) return
    const newTask = {
      id: crypto.randomUUID(),
      text: text.trim(),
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
    if (!newText.trim()) return
    const updated = tasks.map(task =>
      task.id === id ? { ...task, text: newText.trim() } : task
    )
    setTasks(updated)
    saveTasks(updated)
  }

  function clearCompleted() {
    const updated = tasks.filter(task => !task.completed)
    setTasks(updated)
    saveTasks(updated)
  }

  const pending = tasks.filter(t => !t.completed).length
  const completed = tasks.filter(t => t.completed).length

  return { tasks, addTask, toggleTask, updateTask, deleteTask, clearCompleted, pending, completed }
}
