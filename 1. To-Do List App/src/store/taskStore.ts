import { create } from "zustand"
import type { Task, TaskList, CreateTaskRequest, TaskFilters } from "@/types"
import { saveToStorage, loadFromStorage } from "@/utils/storage"

interface TaskStoreState {
  // Data
  tasks: Task[]
  lists: TaskList[]
  currentListId: string | null
  selectedTaskId: string | null
  filters: TaskFilters

  // UI State
  loading: boolean
  error: string | null
  searchQuery: string
  sortField: "title" | "dueDate" | "priority" | "createdAt"
  sortOrder: "asc" | "desc"
}

interface TaskStoreActions {
  // Task actions
  addTask: (task: CreateTaskRequest) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void

  // List actions
  addList: (list: Omit<TaskList, "id" | "taskCount" | "completedCount" | "createdAt" | "updatedAt" | "userId">) => void
  updateList: (id: string, updates: Partial<TaskList>) => void
  deleteList: (id: string) => void
  setCurrentList: (id: string | null) => void

  // UI actions
  setSelectedTask: (id: string | null) => void
  setFilters: (filters: TaskFilters) => void
  setSearchQuery: (query: string) => void
  setSorting: (field: TaskStoreState["sortField"], order: TaskStoreState["sortOrder"]) => void

  // Data management
  loadData: () => void
  saveData: () => void
  clearError: () => void
}

type TaskStore = TaskStoreState & TaskStoreActions

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  // Initial state
  tasks: [],
  lists: [],
  currentListId: null,
  selectedTaskId: null,
  filters: {},
  loading: false,
  error: null,
  searchQuery: "",
  sortField: "createdAt",
  sortOrder: "desc",

  // Task actions
  addTask: (taskRequest: CreateTaskRequest) => {
    const newTask: Task = {
      id: generateId(),
      title: taskRequest.title,
      description: taskRequest.description,
      completed: false,
      priority: taskRequest.priority || "medium",
      dueDate: taskRequest.dueDate,
      createdAt: new Date(),
      updatedAt: new Date(),
      listId: taskRequest.listId,
      tags: taskRequest.tags || [],
    }

    set((state) => {
      const updatedTasks = [...state.tasks, newTask]
      const updatedLists = state.lists.map((list) =>
        list.id === newTask.listId ? { ...list, taskCount: list.taskCount + 1, updatedAt: new Date() } : list,
      )

      return {
        tasks: updatedTasks,
        lists: updatedLists,
      }
    })

    get().saveData()
  },

  updateTask: (id: string, updates: Partial<Task>) => {
    set((state) => {
      const updatedTasks = state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates, updatedAt: new Date() } : task,
      )

      // Update list counts if completion status changed
      let updatedLists = state.lists
      if ("completed" in updates) {
        const task = state.tasks.find((t) => t.id === id)
        if (task) {
          updatedLists = state.lists.map((list) =>
            list.id === task.listId
              ? {
                  ...list,
                  completedCount: updates.completed ? list.completedCount + 1 : list.completedCount - 1,
                  updatedAt: new Date(),
                }
              : list,
          )
        }
      }

      return {
        tasks: updatedTasks,
        lists: updatedLists,
      }
    })

    get().saveData()
  },

  deleteTask: (id: string) => {
    set((state) => {
      const taskToDelete = state.tasks.find((task) => task.id === id)
      if (!taskToDelete) return state

      const updatedTasks = state.tasks.filter((task) => task.id !== id)
      const updatedLists = state.lists.map((list) =>
        list.id === taskToDelete.listId
          ? {
              ...list,
              taskCount: list.taskCount - 1,
              completedCount: taskToDelete.completed ? list.completedCount - 1 : list.completedCount,
              updatedAt: new Date(),
            }
          : list,
      )

      return {
        tasks: updatedTasks,
        lists: updatedLists,
        selectedTaskId: state.selectedTaskId === id ? null : state.selectedTaskId,
      }
    })

    get().saveData()
  },

  toggleTask: (id: string) => {
    const task = get().tasks.find((t) => t.id === id)
    if (task) {
      get().updateTask(id, { completed: !task.completed })
    }
  },

  // List actions
  addList: (listData) => {
    const newList: TaskList = {
      id: generateId(),
      name: listData.name,
      description: listData.description,
      color: listData.color || "#0ea5e9",
      icon: listData.icon || "list",
      taskCount: 0,
      completedCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      userId: "default-user",
    }

    set((state) => ({
      lists: [...state.lists, newList],
    }))

    get().saveData()
  },

  updateList: (id: string, updates: Partial<TaskList>) => {
    set((state) => ({
      lists: state.lists.map((list) => (list.id === id ? { ...list, ...updates, updatedAt: new Date() } : list)),
    }))

    get().saveData()
  },

  deleteList: (id: string) => {
    set((state) => {
      // Move tasks from deleted list to default list
      const defaultList = state.lists.find((list) => list.name === "My Tasks")
      const defaultListId = defaultList?.id || state.lists[0]?.id

      const updatedTasks = state.tasks.map((task) =>
        task.listId === id ? { ...task, listId: defaultListId, updatedAt: new Date() } : task,
      )

      const updatedLists = state.lists.filter((list) => list.id !== id)

      return {
        tasks: updatedTasks,
        lists: updatedLists,
        currentListId: state.currentListId === id ? null : state.currentListId,
      }
    })

    get().saveData()
  },

  setCurrentList: (id: string | null) => {
    set({ currentListId: id })
  },

  // UI actions
  setSelectedTask: (id: string | null) => {
    set({ selectedTaskId: id })
  },

  setFilters: (filters: TaskFilters) => {
    set({ filters })
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query })
  },

  setSorting: (field: TaskStoreState["sortField"], order: TaskStoreState["sortOrder"]) => {
    set({ sortField: field, sortOrder: order })
  },

  // Data management
  loadData: () => {
    try {
      set({ loading: true, error: null })
      const data = loadFromStorage()

      set({
        tasks: data.tasks || [],
        lists: data.lists || [],
        currentListId: data.lists?.[0]?.id || null,
        loading: false,
      })
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "Failed to load data",
      })
    }
  },

  saveData: () => {
    try {
      const { tasks, lists } = get()
      saveToStorage({ tasks, lists })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to save data",
      })
    }
  },

  clearError: () => {
    set({ error: null })
  },
}))
