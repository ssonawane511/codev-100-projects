"use client"

import type React from "react"
import { clsx } from "clsx"
import { Calendar, MoreHorizontal } from "lucide-react"
import { Checkbox } from "@/components/ui/Checkbox"
import { Button } from "@/components/ui/Button"
import type { Task } from "@/types"
import { formatDate, isOverdue, isToday } from "@/utils/dateHelpers"
import { TASK_PRIORITIES } from "@/utils/constants"

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  isSelected?: boolean
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onEdit, onDelete, isSelected = false }) => {
  const priority = TASK_PRIORITIES[task.priority]
  const isDue = task.dueDate && isOverdue(task.dueDate)
  const isDueToday = task.dueDate && isToday(task.dueDate)

  return (
    <div
      className={clsx(
        "group flex items-center p-4 bg-white border border-neutral-200 rounded-lg transition-all duration-200",
        "hover:shadow-sm hover:border-neutral-300",
        isSelected && "ring-2 ring-primary-500 border-primary-500",
        task.completed && "opacity-60",
      )}
    >
      {/* Checkbox */}
      <div className="flex-shrink-0 mr-3">
        <Checkbox checked={task.completed} onChange={() => onToggle(task.id)} />
      </div>

      {/* Task Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h3
            className={clsx(
              "text-sm font-medium truncate cursor-pointer",
              task.completed ? "line-through text-neutral-500" : "text-neutral-900",
            )}
            onClick={() => onEdit(task.id)}
          >
            {task.title}
          </h3>

          {/* Priority Indicator */}
          {task.priority !== "low" && (
            <div
              className="w-2 h-2 rounded-full ml-2 flex-shrink-0"
              style={{ backgroundColor: priority.color }}
              title={`${priority.label} priority`}
            />
          )}
        </div>

        {/* Description */}
        {task.description && <p className="text-xs text-neutral-600 mt-1 truncate">{task.description}</p>}

        {/* Due Date and Tags */}
        <div className="flex items-center mt-2 space-x-3">
          {task.dueDate && (
            <div
              className={clsx(
                "flex items-center text-xs",
                isDue ? "text-red-600" : isDueToday ? "text-orange-600" : "text-neutral-500",
              )}
            >
              <Calendar className="w-3 h-3 mr-1" />
              {formatDate(task.dueDate)}
            </div>
          )}

          {task.tags && task.tags.length > 0 && (
            <div className="flex items-center space-x-1">
              {task.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="px-2 py-0.5 text-xs bg-neutral-100 text-neutral-600 rounded">
                  {tag}
                </span>
              ))}
              {task.tags.length > 2 && <span className="text-xs text-neutral-500">+{task.tags.length - 2}</span>}
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex-shrink-0 ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <Button variant="ghost" size="sm" className="p-1" onClick={() => onDelete(task.id)}>
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
