import type React from "react"
import { clsx } from "clsx"

interface SkeletonProps {
  className?: string
  width?: string | number
  height?: string | number
}

export const Skeleton: React.FC<SkeletonProps> = ({ className, width, height }) => {
  return <div className={clsx("animate-pulse bg-neutral-200 rounded", className)} style={{ width, height }} />
}

export const TaskItemSkeleton: React.FC = () => {
  return (
    <div className="flex items-center p-4 bg-white border border-neutral-200 rounded-lg">
      <Skeleton className="w-4 h-4 rounded mr-3" />
      <div className="flex-1">
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  )
}

export const TaskListSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, index) => (
        <TaskItemSkeleton key={index} />
      ))}
    </div>
  )
}

export const StatCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <Skeleton className="h-3 w-16 mb-2" />
          <Skeleton className="h-6 w-8" />
        </div>
        <Skeleton className="w-12 h-12 rounded-lg" />
      </div>
    </div>
  )
}
