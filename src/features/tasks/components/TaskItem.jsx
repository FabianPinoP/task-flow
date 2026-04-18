import { useState } from "react"
import { TaskItemEditMode } from "./TaskItemEditMode"
import { TaskItemViewMode } from "./TaskItemViewMode"

export function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  function handleSave() {
    if (draft.trim() && draft.trim() !== task.text) {
      onUpdate(task.id, draft)
    }
    setEditing(false)
  }

  function handleCancel() {
    setDraft(task.text)
    setEditing(false)
  }

  return (
    <article className="flex items-center gap-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 transition-all hover:shadow-sm">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        disabled={editing}
        className="h-4 w-4 cursor-pointer accent-[hsl(var(--primary))] shrink-0"
        aria-label={`Marcar "${task.text}" como ${task.completed ? "pendiente" : "completada"}`}
      />
      {editing ? (
        <TaskItemEditMode
          draft={draft}
          onDraftChange={setDraft}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      ) : (
        <TaskItemViewMode
          task={task}
          onEdit={() => { setDraft(task.text); setEditing(true) }}
          onDelete={() => onDelete(task.id)}
        />
      )}
    </article>
  )
}
