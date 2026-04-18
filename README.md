# TaskFlow

Una aplicación web de gestión de tareas construida con React, Tailwind CSS y shadcn/ui. Permite agregar, editar, completar y eliminar tareas, con soporte para modo claro y oscuro. Los datos se persisten en el navegador usando `localStorage`.

---

## Tecnologías utilizadas

- **React 19** — librería de interfaz de usuario
- **Vite** — herramienta de desarrollo y bundler
- **Tailwind CSS v4** — utilidades de estilos
- **shadcn/ui** — componentes de interfaz accesibles (Button, Input, Card, Badge)
- **Radix UI** — primitivos de accesibilidad
- **Lucide React** — íconos SVG
- **localStorage** — persistencia de datos en el navegador (formato JSON)

---

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior

---

## Instalación y ejecución

```bash
# 1. Clonar o descargar el proyecto
git clone <url-del-repositorio>
cd taskflow

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Luego abre tu navegador en `http://localhost:8080`

### Otros comandos

```bash
npm run build    # Construye la versión de producción
npm run preview  # Vista previa del build de producción
```

---

## Cómo usar la aplicación

1. **Agregar una tarea** — escribe en el campo de texto y presiona "Agregar" o la tecla Enter
2. **Completar una tarea** — haz clic en el checkbox a la izquierda de la tarea
3. **Editar una tarea** — haz clic en el ícono de lápiz; escribe el nuevo texto y confirma con Enter o el ícono ✓, o cancela con Escape o el ícono ✕ (solo disponible en tareas pendientes)
4. **Eliminar una tarea** — haz clic en el ícono de papelera a la derecha
5. **Limpiar completadas** — aparece un botón "Limpiar completadas" cuando hay tareas terminadas
6. **Cambiar tema** — haz clic en el ícono de luna/sol en la esquina superior derecha

Las tareas se guardan automáticamente en el navegador y persisten al recargar la página.

---

## Estructura del proyecto

```
src/
├── components/
│   └── ui/                         # Componentes base de shadcn/ui
│       ├── badge.jsx
│       ├── button.jsx
│       ├── card.jsx
│       └── input.jsx
├── features/
│   ├── tasks/                      # Feature de gestión de tareas
│   │   ├── components/
│   │   │   ├── TaskInput.jsx        # Formulario para nueva tarea
│   │   │   ├── TaskItem.jsx         # Orquestador: alterna entre modo vista y edición
│   │   │   ├── TaskItemViewMode.jsx # Modo vista: texto, botones editar/eliminar
│   │   │   ├── TaskItemEditMode.jsx # Modo edición: input, botones guardar/cancelar
│   │   │   └── TaskList.jsx         # Lista con contadores y acciones
│   │   ├── hooks/
│   │   │   └── useTasks.js         # Lógica de estado de tareas
│   │   └── storage.js              # Capa de persistencia en localStorage
│   └── theme/                      # Feature de tema visual
│       ├── components/
│       │   └── ThemeToggle.jsx
│       └── hooks/
│           └── useTheme.js         # Lógica de dark/light mode
├── lib/
│   ├── constants.js                # Claves de localStorage centralizadas
│   ├── theme.js                    # Función pura applyTheme()
│   ├── validation.js               # Utilidades de validación de texto
│   └── utils.js                    # Utilidad cn() para clases Tailwind
├── shared/
│   └── components/
│       └── Header.jsx              # Barra de navegación con toggle
├── App.jsx                         # Componente raíz
├── index.css                       # Variables CSS y configuración Tailwind
└── main.jsx                        # Punto de entrada
```

---

## Arquitectura y decisiones de diseño

### Arquitectura por feature

El proyecto usa arquitectura basada en features. Cada funcionalidad (tasks, theme) vive en su propia carpeta con componentes y hooks propios. Esto mantiene el código cohesivo y facilita escalar la aplicación.

### Persistencia con localStorage

Al no contar con backend, los datos se guardan en `localStorage` en formato JSON. La lógica de lectura y escritura está encapsulada en `storage.js`, separada del hook `useTasks`. Las claves de almacenamiento están centralizadas en `lib/constants.js`.

### Estado con useState

- `useTasks` — maneja el array de tareas y expone `addTask`, `toggleTask`, `updateTask`, `deleteTask`, `clearCompleted`
- `useTheme` — maneja el tema activo (`"light"` / `"dark"`) y aplica la clase `.dark` en el elemento `<html>`

### Componentes shadcn/ui personalizados

Los componentes base (Button, Input, Card, Badge) usan variables CSS propias con una paleta violeta coherente que funciona en ambos temas.

### Accesibilidad

- Etiquetas semánticas: `header`, `main`, `section`, `article`, `form`, `ul`, `li`
- Atributos `aria-label` en botones e inputs
- Navegación por teclado funcional
- Indicadores de foco visibles
