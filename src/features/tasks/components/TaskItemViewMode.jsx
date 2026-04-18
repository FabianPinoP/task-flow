import { Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function TaskItemViewMode({ task, onEdit, onDelete }) {
  return (
    <>
      <span
        className={cn(
          "flex-1 text-sm text-[hsl(var(--foreground))] transition-all",
          task.completed && "line-through text-[hsl(var(--muted-foreground))]"
        )}
      >
        {task.text}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={onEdit}
        disabled={task.completed}
        className="h-8 w-8 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]"
        aria-label={`Editar tarea "${task.text}"`}
      >
        <Pencil className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={onDelete}
        className="h-8 w-8 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--destructive))]"
        aria-label={`Eliminar tarea "${task.text}"`}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </>
  )
}
