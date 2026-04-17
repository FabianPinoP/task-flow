import { useState } from "react"
import { Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function TaskInput({ onAdd }) {
  const [value, setValue] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    if (!value.trim()) return
    onAdd(value)
    setValue("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Agregar nueva tarea..."
        className="flex-1"
        aria-label="Nueva tarea"
      />
      <Button type="submit" disabled={!value.trim()} aria-label="Agregar tarea">
        <Plus className="h-4 w-4" />
        Agregar
      </Button>
    </form>
  )
}
