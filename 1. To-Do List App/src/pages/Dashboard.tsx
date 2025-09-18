"use client"

import type React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Plus, TrendingUp, CheckCircle, Clock, AlertTriangle } from "lucide-react"
import { TaskList } from "@/components/task/TaskList"
import { TaskStats } from "@/components/task/TaskStats"
import { TaskForm } from "@/components/task/TaskForm"
import { Button } from "@/components/ui/Button"
import { StatCardSkeleton } from "@/components/common/SkeletonLoader"
import { useTasks } from "@/hooks/useTasks"
import { useLists } from "@/hooks/useLists"
import { useToast } from "@/hooks/useToast"
import { isToday, isTomorrow, isOverdue } from "@/utils/dateHelpers"

export const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const { tasks, taskStats, toggleTask, deleteTask, addTask } = useTasks()
  const { lists } = useLists()
  const { success, error } = useToast()
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  // Dashboard-specific task filtering
  const todayTasks = tasks.filter((task) => task.dueDate && isToday(task.dueDate) && !task.completed)
  const upcomingTasks = tasks.filter((task) => task.dueDate && isTomorrow(task.dueDate) && !task.completed)
  const overdueTasks = tasks.filter((task) => task.dueDate && isOverdue(task.dueDate) && !task.completed)
  const recentTasks = tasks.slice(0, 5) // Show 5 most recent tasks

  const handleTaskEdit = (id: string) => {
    navigate(`/task/${id}`)
  }

  const handleTaskCreate = async (taskData: any) => {
    try {
      setLoading(true)
      await addTask(taskData)
      setIsTaskFormOpen(false)
      success("Task created", "Your new task has been added successfully")
    } catch (err) {
      error("Failed to create task", "Please try again")
    } finally {
      setLoading(false)
    }
  }

  const handleTaskToggle = async (id: string) => {
    try {
      await toggleTask(id)
      const task = tasks.find((t) => t.id === id)
      if (task) {
        success(
          task.completed ? "Task completed" : "Task reopened",
          task.completed ? "Great job!" : "Task marked as active",
        )
      }
    } catch (err) {
      error("Failed to update task", "Please try again")
    }
  }

  const handleTaskDelete = async (id: string) => {
    try {
      await deleteTask(id)
      success("Task deleted", "The task has been removed")
    } catch (err) {
      error("Failed to delete task", "Please try again")
    }
  }

  const defaultListId = lists[0]?.id || "default"

  // Quick stats cards
  const quickStats = [
    {
      title: "Today's Tasks",
      value: todayTasks.length,
      icon: Clock,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Completed",
      value: taskStats.completed,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Overdue",
      value: overdueTasks.length,
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      title: "Total Progress",
      value: `${taskStats.total > 0 ? Math.round((taskStats.completed / taskStats.total) * 100) : 0}%`,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  return (
    <>
      <div className="p-6 max-w-6xl mx-auto animate-fade-in">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-2">Good morning!</h2>
              <p className="text-neutral-600">Here's what you have planned for today</p>
            </div>
            <Button variant="primary" onClick={() => setIsTaskFormOpen(true)} disabled={loading}>
              <Plus className="w-4 h-4 mr-2" />
              Quick Add Task
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {loading
              ? Array.from({ length: 4 }).map((_, index) => <StatCardSkeleton key={index} />)
              : quickStats.map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={stat.title}
                      className="bg-white rounded-lg border border-neutral-200 p-4 animate-slide-in"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-neutral-600 mb-1">{stat.title}</p>
                          <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <Icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                      </div>
                    </div>
                  )
                })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Tasks */}
            {todayTasks.length > 0 && (
              <div className="bg-white rounded-lg border border-neutral-200 p-6 animate-slide-in">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Due Today</h3>
                <TaskList
                  tasks={todayTasks}
                  onTaskToggle={handleTaskToggle}
                  onTaskEdit={handleTaskEdit}
                  onTaskDelete={handleTaskDelete}
                  loading={loading}
                />
              </div>
            )}

            {/* Overdue Tasks */}
            {overdueTasks.length > 0 && (
              <div className="bg-white rounded-lg border border-red-200 p-6 animate-slide-in">
                <h3 className="text-lg font-semibold text-red-700 mb-4">Overdue</h3>
                <TaskList
                  tasks={overdueTasks}
                  onTaskToggle={handleTaskToggle}
                  onTaskEdit={handleTaskEdit}
                  onTaskDelete={handleTaskDelete}
                  loading={loading}
                />
              </div>
            )}

            {/* Recent Tasks */}
            <div className="bg-white rounded-lg border border-neutral-200 p-6 animate-slide-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900">Recent Tasks</h3>
                <Button variant="ghost" size="sm" onClick={() => navigate("/tasks")}>
                  View All
                </Button>
              </div>
              <TaskList
                tasks={recentTasks}
                onTaskToggle={handleTaskToggle}
                onTaskEdit={handleTaskEdit}
                onTaskDelete={handleTaskDelete}
                onTaskCreate={() => setIsTaskFormOpen(true)}
                loading={loading}
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Task Statistics */}
            <div className="animate-slide-in">
              <TaskStats {...taskStats} />
            </div>

            {/* Upcoming Tasks */}
            {upcomingTasks.length > 0 && (
              <div className="bg-white rounded-lg border border-neutral-200 p-4 animate-slide-in">
                <h3 className="text-sm font-semibold text-neutral-700 mb-3">Tomorrow</h3>
                <div className="space-y-2">
                  {upcomingTasks.slice(0, 3).map((task) => (
                    <div key={task.id} className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 rounded-full bg-orange-400" />
                      <span className="truncate">{task.title}</span>
                    </div>
                  ))}
                  {upcomingTasks.length > 3 && (
                    <p className="text-xs text-neutral-500">+{upcomingTasks.length - 3} more</p>
                  )}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-lg border border-neutral-200 p-4 animate-slide-in">
              <h3 className="text-sm font-semibold text-neutral-700 mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => navigate("/tasks")}>
                  View All Tasks
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => navigate("/settings")}
                >
                  Settings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={() => setIsTaskFormOpen(false)}
        onSubmit={handleTaskCreate}
        listId={defaultListId}
      />
    </>
  )
}

export default Dashboard
