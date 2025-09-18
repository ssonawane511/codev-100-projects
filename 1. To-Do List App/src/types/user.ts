export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  preferences: UserPreferences
  createdAt: Date
  lastLoginAt?: Date
}

export interface UserPreferences {
  theme: "light" | "dark" | "system"
  defaultListId?: string
  showCompletedTasks: boolean
  taskView: "list" | "board"
  notifications: {
    dueDateReminders: boolean
    dailyDigest: boolean
  }
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}
