import { STORAGE_KEYS } from "@/lib/constants"

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TASKS)
    return raw ? JSON.parse(raw) : []
  } catch (error) {
    console.error("Failed to load tasks from storage:", error)
    return []
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks))
  } catch (error) {
    console.error("Failed to save tasks to storage:", error)
  }
}
