// Common utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>

// Union types for better type safety
export type TaskStatus = "pending" | "in-progress" | "completed" | "cancelled"
export type SortOrder = "asc" | "desc"
export type SortField = "title" | "dueDate" | "priority" | "createdAt"

// Form types
export type FormState<T> = {
  data: T
  errors: Partial<Record<keyof T, string>>
  isSubmitting: boolean
  isValid: boolean
}
