import type { Task, TaskList, TaskFilters, CreateTaskRequest } from "./index"

// Component prop types
export interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  isSelected?: boolean
  className?: string
}

export interface TaskFormProps {
  onSubmit: (task: CreateTaskRequest) => void
  onCancel: () => void
  initialData?: Partial<CreateTaskRequest>
}

export interface TaskListProps {
  tasks: Task[]
  onTaskToggle: (id: string) => void
  onTaskEdit: (id: string) => void
  onTaskDelete: (id: string) => void
  selectedTaskId?: string
  className?: string
}

export interface ListItemProps {
  list: TaskList
  onSelect: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  isSelected?: boolean
  className?: string
}

// Event handler types
export type TaskFormSubmitHandler = (task: CreateTaskRequest) => void
export type TaskFormCancelHandler = () => void
export type TaskToggleHandler = (id: string) => void
export type TaskEditHandler = (id: string) => void
export type TaskDeleteHandler = (id: string) => void

// Hook result types
export interface ApiHookResult<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export interface PaginatedHookResult<T> extends ApiHookResult<T[]> {
  pagination: {
    page: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
  loadMore: () => void
}

// UI state types
export interface ModalState {
  isOpen: boolean
  type: "create" | "edit" | "delete" | null
  data?: any
}

export interface FilterState {
  filters: TaskFilters
  sortField: "title" | "dueDate" | "priority" | "createdAt"
  sortOrder: "asc" | "desc"
  searchQuery: string
}
