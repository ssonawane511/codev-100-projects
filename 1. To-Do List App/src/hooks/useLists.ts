"use client"

import { useMemo } from "react"
import { useTaskStore } from "@/store"

export const useLists = () => {
  const { lists, tasks, currentListId, addList, updateList, deleteList, setCurrentList } = useTaskStore()

  // Calculate task counts for each list
  const listsWithCounts = useMemo(() => {
    return lists.map((list) => {
      const listTasks = tasks.filter((task) => task.listId === list.id)
      const taskCount = listTasks.length
      const completedCount = listTasks.filter((task) => task.completed).length

      return {
        ...list,
        taskCount,
        completedCount,
      }
    })
  }, [lists, tasks])

  // Get current list
  const currentList = useMemo(() => {
    return listsWithCounts.find((list) => list.id === currentListId) || null
  }, [listsWithCounts, currentListId])

  // List statistics
  const listStats = useMemo(() => {
    const totalLists = lists.length
    const totalTasks = tasks.length
    const completedTasks = tasks.filter((task) => task.completed).length
    const activeLists = lists.filter((list) => {
      const listTasks = tasks.filter((task) => task.listId === list.id)
      return listTasks.some((task) => !task.completed)
    }).length

    return {
      totalLists,
      totalTasks,
      completedTasks,
      activeLists,
    }
  }, [lists, tasks])

  return {
    lists: listsWithCounts,
    currentList,
    currentListId,
    listStats,
    addList,
    updateList,
    deleteList,
    setCurrentList,
  }
}
