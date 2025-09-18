export interface TaskList {
  id: string
  name: string
  description?: string
  color?: string
  icon?: string
  taskCount: number
  completedCount: number
  createdAt: Date
  updatedAt: Date
  userId: string
}

export interface CreateListRequest {
  name: string
  description?: string
  color?: string
  icon?: string
}

export interface UpdateListRequest {
  id: string
  name?: string
  description?: string
  color?: string
  icon?: string
}

// Utility types for lists
export type ListUpdate = Partial<
  Omit<TaskList, "id" | "createdAt" | "updatedAt" | "taskCount" | "completedCount" | "userId">
>
