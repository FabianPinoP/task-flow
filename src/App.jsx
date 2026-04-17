import { useTheme } from "@/features/theme/hooks/useTheme"
import { useTasks } from "@/features/tasks/hooks/useTasks"
import { Header } from "@/shared/components/Header"
import { TaskInput } from "@/features/tasks/components/TaskInput"
import { TaskList } from "@/features/tasks/components/TaskList"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { tasks, addTask, toggleTask, updateTask, deleteTask, clearCompleted, pending, completed } = useTasks()

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] transition-colors duration-300">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto max-w-2xl px-4 py-8">
        <Card className="shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-[hsl(var(--foreground))]">
              Mis Tareas
            </CardTitle>
            <CardDescription>
              Organiza tu día agregando y completando tareas
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <TaskInput onAdd={addTask} />
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onUpdate={updateTask}
              onClearCompleted={clearCompleted}
              pending={pending}
              completed={completed}
            />
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
