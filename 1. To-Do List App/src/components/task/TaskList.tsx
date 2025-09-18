"use client"

import type React from "react"
import { TaskItem } from "./TaskItem"
import { TaskListSkeleton } from "@/components/common/SkeletonLoader"
import { EmptyState } from "@/components/common/EmptyState"
import type { Task } from "@/types"

interface TaskListProps {
  tasks: Task[]
  loading?: boolean
  onTaskToggle: (id: string) => void
  onTaskEdit: (id: string) => void
  onTaskDelete: (id: string) => void
  onTaskCreate?: () => void
  selectedTaskId?: string
  emptyStateTitle?: string
  emptyStateDescription?: string
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  loading = false,
  onTaskToggle,
  onTaskEdit,
  onTaskDelete,
  onTaskCreate,
  selectedTaskId,
  emptyStateTitle = "No tasks yet",
  emptyStateDescription = "Create your first task to get started",
}) => {
  if (loading) {
    return <TaskListSkeleton count={5} />
  }

  if (tasks.length === 0) {
    return (
      <EmptyState
        icon={
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        }
        title={emptyStateTitle}
        description={emptyStateDescription}
        action={
          onTaskCreate
            ? {
                label: "Create Task",
                onClick: onTaskCreate,
              }
            : undefined
        }
      />
    )
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onTaskToggle}
          onEdit={onTaskEdit}
          onDelete={onTaskDelete}
          isSelected={selectedTaskId === task.id}
        />
      ))}
    </div>
  )
}
