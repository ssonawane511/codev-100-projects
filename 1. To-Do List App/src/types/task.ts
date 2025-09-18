export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: TaskPriority
  dueDate?: Date
  createdAt: Date
  updatedAt: Date
  listId: string
  subtasks?: Task[]
  tags?: string[]
}

export type TaskPriority = "low" | "medium" | "high"

export interface CreateTaskRequest {
  title: string
  description?: string
  priority?: TaskPriority
  dueDate?: Date
  listId: string
  tags?: string[]
}

export interface UpdateTaskRequest {
  id: string
  title?: string
  description?: string
  completed?: boolean
  priority?: TaskPriority
  dueDate?: Date
  tags?: string[]
}

export interface TaskFilters {
  completed?: boolean
  priority?: TaskPriority
  dueDate?: {
    from?: Date
    to?: Date
  }
  tags?: string[]
  search?: string
}

// Utility types for tasks
export type TaskUpdate = Partial<Omit<Task, "id" | "createdAt" | "updatedAt">>
