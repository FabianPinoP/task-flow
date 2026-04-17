import { useState } from "react"
import { Trash2, Pencil, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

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

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSave()
    if (e.key === "Escape") handleCancel()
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
        <Input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 h-8 text-sm"
          aria-label="Editar tarea"
        />
      ) : (
        <span
          className={cn(
            "flex-1 text-sm text-[hsl(var(--foreground))] transition-all",
            task.completed && "line-through text-[hsl(var(--muted-foreground))]"
          )}
        >
          {task.text}
        </span>
      )}

      {editing ? (
        <>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSave}
            disabled={!draft.trim()}
            className="h-8 w-8 text-[hsl(var(--primary))]"
            aria-label="Guardar cambios"
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCancel}
            className="h-8 w-8 text-[hsl(var(--muted-foreground))]"
            aria-label="Cancelar edición"
          >
            <X className="h-4 w-4" />
          </Button>
        </>
      ) : (
        <>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => { setDraft(task.text); setEditing(true) }}
            disabled={task.completed}
            className="h-8 w-8 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]"
            aria-label={`Editar tarea "${task.text}"`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="h-8 w-8 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--destructive))]"
            aria-label={`Eliminar tarea "${task.text}"`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </>
      )}
    </article>
  )
}
