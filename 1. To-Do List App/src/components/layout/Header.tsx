"use client"

import type React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Plus, Settings, SortAsc, SortDesc } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { TaskSearch } from "@/components/task/TaskSearch"
import { TaskFilter } from "@/components/task/TaskFilter"
import { TaskForm } from "@/components/task/TaskForm"
import { useTasks } from "@/hooks/useTasks"
import { useTaskStore } from "@/store"

export const Header: React.FC = () => {
  const navigate = useNavigate()
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
  const { searchQuery, filters, sortField, sortOrder, setSearchQuery, setFilters, setSorting, addTask } = useTasks()
  const { currentListId, lists } = useTaskStore()

  const currentList = lists.find((list) => list.id === currentListId)
  const defaultListId = currentListId || lists[0]?.id || "default"

  const handleSortToggle = () => {
    setSorting(sortField, sortOrder === "asc" ? "desc" : "asc")
  }

  const handleTaskCreate = (taskData: any) => {
    addTask(taskData)
    setIsTaskFormOpen(false)
  }

  return (
    <>
      <header className="bg-white border-b border-neutral-200 px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/")}
              className="text-2xl font-bold text-neutral-900 hover:text-primary-600 transition-colors"
            >
              Microsoft To Do
            </button>
            {currentList && <span className="text-sm text-neutral-500">/ {currentList.name}</span>}
          </div>

          {/* Search and Filters */}
          <div className="flex-1 max-w-md mx-8 flex items-center space-x-3">
            <TaskSearch value={searchQuery} onChange={setSearchQuery} placeholder="Search tasks..." />
            <TaskFilter filters={filters} onFiltersChange={setFilters} />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSortToggle}
              title={`Sort ${sortOrder === "asc" ? "ascending" : "descending"}`}
            >
              {sortOrder === "asc" ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
            </Button>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <Button variant="primary" size="sm" onClick={() => setIsTaskFormOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              New Task
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/settings")}>
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={() => setIsTaskFormOpen(false)}
        onSubmit={handleTaskCreate}
        listId={defaultListId}
      />
    </>
  )
}
