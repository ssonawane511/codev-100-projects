"use client"

import type React from "react"
import { useState } from "react"
import { Filter, X } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Modal } from "@/components/ui/Modal"
import type { TaskFilters } from "@/types"
import { TASK_PRIORITIES } from "@/utils/constants"

interface TaskFilterProps {
  filters: TaskFilters
  onFiltersChange: (filters: TaskFilters) => void
}

export const TaskFilter: React.FC<TaskFilterProps> = ({ filters, onFiltersChange }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [localFilters, setLocalFilters] = useState<TaskFilters>(filters)

  const hasActiveFilters = Object.keys(filters).some((key) => {
    const value = filters[key as keyof TaskFilters]
    return value !== undefined && value !== null && (typeof value !== "object" || Object.keys(value).length > 0)
  })

  const handleApplyFilters = () => {
    onFiltersChange(localFilters)
    setIsOpen(false)
  }

  const handleClearFilters = () => {
    const emptyFilters: TaskFilters = {}
    setLocalFilters(emptyFilters)
    onFiltersChange(emptyFilters)
    setIsOpen(false)
  }

  const updateFilter = (key: keyof TaskFilters, value: any) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <>
      <Button
        variant={hasActiveFilters ? "primary" : "secondary"}
        size="sm"
        onClick={() => setIsOpen(true)}
        className="relative"
      >
        <Filter className="w-4 h-4 mr-2" />
        Filter
        {hasActiveFilters && <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary-600 rounded-full" />}
      </Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Filter Tasks" size="md">
        <div className="space-y-6">
          {/* Completion Status */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Status</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="completed"
                  checked={localFilters.completed === undefined}
                  onChange={() => updateFilter("completed", undefined)}
                  className="mr-2"
                />
                All tasks
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="completed"
                  checked={localFilters.completed === false}
                  onChange={() => updateFilter("completed", false)}
                  className="mr-2"
                />
                Active tasks
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="completed"
                  checked={localFilters.completed === true}
                  onChange={() => updateFilter("completed", true)}
                  className="mr-2"
                />
                Completed tasks
              </label>
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Priority</label>
            <select
              value={localFilters.priority || ""}
              onChange={(e) => updateFilter("priority", e.target.value || undefined)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All priorities</option>
              {Object.entries(TASK_PRIORITIES).map(([key, priority]) => (
                <option key={key} value={key}>
                  {priority.label}
                </option>
              ))}
            </select>
          </div>

          {/* Due Date Range */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Due Date</label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-neutral-500 mb-1">From</label>
                <input
                  type="date"
                  value={localFilters.dueDate?.from ? localFilters.dueDate.from.toISOString().split("T")[0] : ""}
                  onChange={(e) =>
                    updateFilter("dueDate", {
                      ...localFilters.dueDate,
                      from: e.target.value ? new Date(e.target.value) : undefined,
                    })
                  }
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-500 mb-1">To</label>
                <input
                  type="date"
                  value={localFilters.dueDate?.to ? localFilters.dueDate.to.toISOString().split("T")[0] : ""}
                  onChange={(e) =>
                    updateFilter("dueDate", {
                      ...localFilters.dueDate,
                      to: e.target.value ? new Date(e.target.value) : undefined,
                    })
                  }
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between pt-4">
            <Button variant="ghost" onClick={handleClearFilters}>
              <X className="w-4 h-4 mr-2" />
              Clear All
            </Button>
            <div className="space-x-3">
              <Button variant="secondary" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleApplyFilters}>
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  )
}
