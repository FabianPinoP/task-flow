import { ClipboardList } from "lucide-react"
import { TaskItem } from "./TaskItem"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
export function TaskList({ tasks, onToggle, onDelete, onUpdate, onClearCompleted, pending, completed }) {
  if (tasks.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center py-16 text-[hsl(var(--muted-foreground))]">
        <ClipboardList className="h-12 w-12 mb-3 opacity-40" />
        <p className="text-base font-medium">Sin tareas por ahora</p>
        <p className="text-sm mt-1 opacity-70">Agrega tu primera tarea arriba</p>
      </section>
    )
  }

  return (
    <section aria-label="Lista de tareas" aria-live="polite">
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-2">
          <Badge variant="secondary">{pending} pendiente{pending !== 1 ? "s" : ""}</Badge>
          {completed > 0 && (
            <Badge variant="outline">{completed} completada{completed !== 1 ? "s" : ""}</Badge>
          )}
        </div>
        {completed > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearCompleted}
            className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--destructive))] text-xs"
          >
            Limpiar completadas
          </Button>
        )}
      </div>

      <ul className="flex flex-col gap-2" role="list">
        {tasks.map(task => (
          <li key={task.id}>
            <TaskItem
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
