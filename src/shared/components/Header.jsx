import { CheckSquare } from "lucide-react"
import { ThemeToggle } from "@/features/theme/components/ThemeToggle"

export function Header({ theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-10 border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]/80 backdrop-blur-sm">
      <div className="mx-auto max-w-2xl px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-6 w-6 text-[hsl(var(--primary))]" />
          <h1 className="text-xl font-bold text-[hsl(var(--foreground))] tracking-tight">
            TaskFlow
          </h1>
        </div>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}
