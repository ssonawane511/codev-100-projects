import type { Task, TaskList, User } from "./index"

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  errors?: string[]
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface ApiError {
  message: string
  code: string
  details?: Record<string, any>
}

// API Endpoint Types
export type GetTasksResponse = ApiResponse<Task[]>
export type CreateTaskResponse = ApiResponse<Task>
export type UpdateTaskResponse = ApiResponse<Task>
export type DeleteTaskResponse = ApiResponse<{ id: string }>

export type GetListsResponse = ApiResponse<TaskList[]>
export type CreateListResponse = ApiResponse<TaskList>
export type UpdateListResponse = ApiResponse<TaskList>
export type DeleteListResponse = ApiResponse<{ id: string }>

export type GetUserResponse = ApiResponse<User>
