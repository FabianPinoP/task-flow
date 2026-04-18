import { Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function TaskItemEditMode({ draft, onDraftChange, onSave, onCancel }) {
  function handleKeyDown(e) {
    if (e.key === "Enter") onSave()
    if (e.key === "Escape") onCancel()
  }

  return (
    <>
      <Input
        value={draft}
        onChange={e => onDraftChange(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
        className="flex-1 h-8 text-sm"
        aria-label="Editar tarea"
      />
      <Button
        variant="ghost"
        size="icon"
        onClick={onSave}
        disabled={!draft.trim()}
        className="h-8 w-8 text-[hsl(var(--primary))]"
        aria-label="Guardar cambios"
      >
        <Check className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={onCancel}
        className="h-8 w-8 text-[hsl(var(--muted-foreground))]"
        aria-label="Cancelar edición"
      >
        <X className="h-4 w-4" />
      </Button>
    </>
  )
}
