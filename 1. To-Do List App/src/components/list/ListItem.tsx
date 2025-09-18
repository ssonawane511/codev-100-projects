"use client"

import type React from "react"
import { useState } from "react"
import { clsx } from "clsx"
import { Edit2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import type { TaskList } from "@/types"

interface ListItemProps {
  list: TaskList
  onSelect: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  isSelected?: boolean
  className?: string
}

export const ListItem: React.FC<ListItemProps> = ({
  list,
  onSelect,
  onEdit,
  onDelete,
  isSelected = false,
  className,
}) => {
  const [showActions, setShowActions] = useState(false)

  const completionRate = list.taskCount > 0 ? Math.round((list.completedCount / list.taskCount) * 100) : 0

  return (
    <div
      className={clsx(
        "group relative flex items-center p-3 rounded-lg transition-all duration-200 cursor-pointer",
        isSelected
          ? "bg-primary-100 text-primary-700 border border-primary-200"
          : "text-neutral-700 hover:bg-neutral-100",
        className,
      )}
      onClick={() => onSelect(list.id)}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* List Color Indicator */}
      <div className="w-3 h-3 rounded-full mr-3 flex-shrink-0" style={{ backgroundColor: list.color }} />

      {/* List Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium truncate">{list.name}</h3>
          <span className="text-xs text-neutral-500 ml-2">{list.taskCount}</span>
        </div>

        {list.description && <p className="text-xs text-neutral-500 mt-1 truncate">{list.description}</p>}

        {/* Progress Bar */}
        {list.taskCount > 0 && (
          <div className="mt-2">
            <div className="w-full bg-neutral-200 rounded-full h-1">
              <div
                className="bg-current h-1 rounded-full transition-all duration-300"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-neutral-500 mt-1">
              <span>{list.completedCount} completed</span>
              <span>{completionRate}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      {showActions && (
        <div className="absolute right-2 top-2 flex items-center space-x-1 bg-white rounded shadow-sm border border-neutral-200">
          <Button
            variant="ghost"
            size="sm"
            className="p-1 h-auto"
            onClick={(e) => {
              e.stopPropagation()
              onEdit(list.id)
            }}
          >
            <Edit2 className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="p-1 h-auto text-red-600 hover:text-red-700"
            onClick={(e) => {
              e.stopPropagation()
              onDelete(list.id)
            }}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      )}
    </div>
  )
}
