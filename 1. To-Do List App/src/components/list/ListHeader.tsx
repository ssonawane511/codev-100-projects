"use client"

import type React from "react"
import { Edit2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import type { TaskList } from "@/types"

interface ListHeaderProps {
  list: TaskList | null
  onEdit?: () => void
  onDelete?: () => void
}

export const ListHeader: React.FC<ListHeaderProps> = ({ list, onEdit, onDelete }) => {
  if (!list) {
    return (
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-neutral-900 mb-2">All Tasks</h2>
        <p className="text-neutral-600">View all your tasks across all lists</p>
      </div>
    )
  }

  const completionRate = list.taskCount > 0 ? Math.round((list.completedCount / list.taskCount) * 100) : 0

  return (
    <div className="mb-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: list.color }} />
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-1">{list.name}</h2>
            {list.description && <p className="text-neutral-600 mb-2">{list.description}</p>}
            <div className="flex items-center space-x-4 text-sm text-neutral-500">
              <span>{list.taskCount} tasks</span>
              <span>{list.completedCount} completed</span>
              <span>{completionRate}% complete</span>
            </div>
          </div>
        </div>

        {(onEdit || onDelete) && (
          <div className="flex items-center space-x-1">
            {onEdit && (
              <Button variant="ghost" size="sm" onClick={onEdit}>
                <Edit2 className="w-4 h-4" />
              </Button>
            )}
            {onDelete && (
              <Button variant="ghost" size="sm" onClick={onDelete} className="text-red-600 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {list.taskCount > 0 && (
        <div className="mt-4">
          <div className="w-full bg-neutral-200 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: `${completionRate}%`,
                backgroundColor: list.color,
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
