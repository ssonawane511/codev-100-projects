"use client"

import { useMemo } from "react"
import { useTaskStore } from "@/store"

export const useTasks = () => {
  const {
    tasks,
    currentListId,
    filters,
    searchQuery,
    sortField,
    sortOrder,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    setFilters,
    setSearchQuery,
    setSorting,
  } = useTaskStore()

  // Filter and sort tasks
  const filteredTasks = useMemo(() => {
    let filtered = tasks

    // Filter by current list
    if (currentListId && currentListId !== "all") {
      if (currentListId === "today") {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const tomorrow = new Date(today)
        tomorrow.setDate(tomorrow.getDate() + 1)

        filtered = filtered.filter((task) => task.dueDate && task.dueDate >= today && task.dueDate < tomorrow)
      } else if (currentListId === "important") {
        filtered = filtered.filter((task) => task.priority === "high")
      } else {
        filtered = filtered.filter((task) => task.listId === currentListId)
      }
    }

    // Apply filters
    if (filters.completed !== undefined) {
      filtered = filtered.filter((task) => task.completed === filters.completed)
    }

    if (filters.priority) {
      filtered = filtered.filter((task) => task.priority === filters.priority)
    }

    if (filters.dueDate) {
      filtered = filtered.filter((task) => {
        if (!task.dueDate) return false
        const taskDate = new Date(task.dueDate)

        if (filters.dueDate!.from && taskDate < filters.dueDate!.from) return false
        if (filters.dueDate!.to && taskDate > filters.dueDate!.to) return false

        return true
      })
    }

    if (filters.tags && filters.tags.length > 0) {
      filtered = filtered.filter((task) => task.tags && task.tags.some((tag) => filters.tags!.includes(tag)))
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          (task.description && task.description.toLowerCase().includes(query)) ||
          (task.tags && task.tags.some((tag) => tag.toLowerCase().includes(query))),
      )
    }

    // Sort tasks
    filtered.sort((a, b) => {
      let aValue: any
      let bValue: any

      switch (sortField) {
        case "title":
          aValue = a.title.toLowerCase()
          bValue = b.title.toLowerCase()
          break
        case "dueDate":
          aValue = a.dueDate ? new Date(a.dueDate).getTime() : 0
          bValue = b.dueDate ? new Date(b.dueDate).getTime() : 0
          break
        case "priority":
          const priorityOrder = { high: 3, medium: 2, low: 1 }
          aValue = priorityOrder[a.priority]
          bValue = priorityOrder[b.priority]
          break
        case "createdAt":
        default:
          aValue = new Date(a.createdAt).getTime()
          bValue = new Date(b.createdAt).getTime()
          break
      }

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
      return 0
    })

    return filtered
  }, [tasks, currentListId, filters, searchQuery, sortField, sortOrder])

  // Task statistics
  const taskStats = useMemo(() => {
    const total = filteredTasks.length
    const completed = filteredTasks.filter((task) => task.completed).length
    const pending = total - completed
    const overdue = filteredTasks.filter(
      (task) => task.dueDate && new Date(task.dueDate) < new Date() && !task.completed,
    ).length

    return { total, completed, pending, overdue }
  }, [filteredTasks])

  return {
    tasks: filteredTasks,
    taskStats,
    filters,
    searchQuery,
    sortField,
    sortOrder,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    setFilters,
    setSearchQuery,
    setSorting,
  }
}
