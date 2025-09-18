"use client"

import type React from "react"
import { CheckCircle, Circle, AlertCircle, Clock } from "lucide-react"

interface TaskStatsProps {
  total: number
  completed: number
  pending: number
  overdue: number
}

export const TaskStats: React.FC<TaskStatsProps> = ({ total, completed, pending, overdue }) => {
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  const stats = [
    {
      label: "Total",
      value: total,
      icon: Circle,
      color: "text-neutral-500",
    },
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      label: "Pending",
      value: pending,
      icon: Clock,
      color: "text-blue-600",
    },
    {
      label: "Overdue",
      value: overdue,
      icon: AlertCircle,
      color: "text-red-600",
    },
  ]

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-neutral-700">Task Overview</h3>
        <div className="text-sm text-neutral-500">{completionRate}% complete</div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="text-center">
              <div className={`flex items-center justify-center mb-1 ${stat.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-lg font-semibold text-neutral-900">{stat.value}</div>
              <div className="text-xs text-neutral-500">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="w-full bg-neutral-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </div>
  )
}
