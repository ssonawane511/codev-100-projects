import type { Task, TaskList, User } from "@/types"

export interface StorageData {
  tasks: Task[]
  lists: TaskList[]
  user: User | null
  version: string
}

const STORAGE_KEY = "microsoft-todo-app"
const CURRENT_VERSION = "1.0.0"

export const saveToStorage = (data: Partial<StorageData>): void => {
  try {
    const existingData = loadFromStorage()
    const updatedData: StorageData = {
      ...existingData,
      ...data,
      version: CURRENT_VERSION,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData))
  } catch (error) {
    console.error("Failed to save to localStorage:", error)
  }
}

export const loadFromStorage = (): StorageData => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) {
      return getDefaultStorageData()
    }

    const parsed = JSON.parse(data)

    // Handle version migration if needed
    if (parsed.version !== CURRENT_VERSION) {
      return migrateStorageData(parsed)
    }

    return parsed
  } catch (error) {
    console.error("Failed to load from localStorage:", error)
    return getDefaultStorageData()
  }
}

export const clearStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error("Failed to clear localStorage:", error)
  }
}

const getDefaultStorageData = (): StorageData => ({
  tasks: [],
  lists: [
    {
      id: "default",
      name: "My Tasks",
      description: "Default task list",
      color: "#0ea5e9",
      icon: "list",
      taskCount: 0,
      completedCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      userId: "default-user",
    },
  ],
  user: null,
  version: CURRENT_VERSION,
})

const migrateStorageData = (oldData: any): StorageData => {
  // Handle data migration between versions
  console.log("Migrating storage data from version", oldData.version, "to", CURRENT_VERSION)
  return getDefaultStorageData()
}
