"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Calendar, Tag, Flag, Clock, Edit2, Trash2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Checkbox } from "@/components/ui/Checkbox"
import { Modal } from "@/components/ui/Modal"
import { useTaskStore } from "@/store"
import { formatDateTime, getRelativeDate } from "@/utils/dateHelpers"
import { TASK_PRIORITIES } from "@/utils/constants"
import type { TaskPriority } from "@/types"

export const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { tasks, lists, updateTask, deleteTask, toggleTask } = useTaskStore()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const task = tasks.find((t) => t.id === id)
  const taskList = task ? lists.find((l) => l.id === task.listId) : null

  const [editData, setEditData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || ("medium" as TaskPriority),
    dueDate: task?.dueDate ? task.dueDate.toISOString().split("T")[0] : "",
    tags: task?.tags?.join(", ") || "",
  })

  useEffect(() => {
    if (task) {
      setEditData({
        title: task.title,
        description: task.description || "",
        priority: task.priority,
        dueDate: task.dueDate ? task.dueDate.toISOString().split("T")[0] : "",
        tags: task.tags?.join(", ") || "",
      })
    }
  }, [task])

  if (!task) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-neutral-900 mb-2">Task not found</h2>
          <p className="text-neutral-600 mb-4">The task you're looking for doesn't exist or has been deleted.</p>
          <Button onClick={() => navigate("/")}>Go to Dashboard</Button>
        </div>
      </div>
    )
  }

  const handleSave = () => {
    const updates = {
      title: editData.title,
      description: editData.description || undefined,
      priority: editData.priority,
      dueDate: editData.dueDate ? new Date(editData.dueDate) : undefined,
      tags: editData.tags
        ? editData.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        : [],
    }

    updateTask(task.id, updates)
    setIsEditing(false)
  }

  const handleDelete = () => {
    deleteTask(task.id)
    navigate("/")
  }

  const priority = TASK_PRIORITIES[task.priority]

  return (
    <>
      <div className="p-6 max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={() => navigate("/")} className="p-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" onClick={() => setIsEditing(true)}>
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" onClick={() => setShowDeleteConfirm(true)} className="text-red-600">
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Task Content */}
        <div className="bg-white rounded-lg border border-neutral-200 p-6">
          {/* Task Title and Completion */}
          <div className="flex items-start space-x-3 mb-6">
            <div className="mt-1">
              <Checkbox checked={task.completed} onChange={() => toggleTask(task.id)} />
            </div>
            <div className="flex-1">
              <h1
                className={`text-2xl font-bold ${
                  task.completed ? "line-through text-neutral-500" : "text-neutral-900"
                }`}
              >
                {task.title}
              </h1>
              {taskList && (
                <div className="flex items-center mt-2">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: taskList.color }} />
                  <span className="text-sm text-neutral-600">{taskList.name}</span>
                </div>
              )}
            </div>
          </div>

          {/* Task Details */}
          <div className="space-y-4">
            {/* Description */}
            {task.description && (
              <div>
                <h3 className="text-sm font-medium text-neutral-700 mb-2">Description</h3>
                <p className="text-neutral-600 whitespace-pre-wrap">{task.description}</p>
              </div>
            )}

            {/* Priority */}
            <div className="flex items-center space-x-3">
              <Flag className="w-4 h-4 text-neutral-400" />
              <span className="text-sm text-neutral-600">Priority:</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: priority.color }} />
                <span className="text-sm font-medium">{priority.label}</span>
              </div>
            </div>

            {/* Due Date */}
            {task.dueDate && (
              <div className="flex items-center space-x-3">
                <Calendar className="w-4 h-4 text-neutral-400" />
                <span className="text-sm text-neutral-600">Due:</span>
                <span className="text-sm font-medium">{getRelativeDate(task.dueDate)}</span>
                <span className="text-sm text-neutral-500">({formatDateTime(task.dueDate)})</span>
              </div>
            )}

            {/* Tags */}
            {task.tags && task.tags.length > 0 && (
              <div className="flex items-center space-x-3">
                <Tag className="w-4 h-4 text-neutral-400" />
                <span className="text-sm text-neutral-600">Tags:</span>
                <div className="flex flex-wrap gap-2">
                  {task.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs bg-neutral-100 text-neutral-700 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Timestamps */}
            <div className="pt-4 border-t border-neutral-200">
              <div className="flex items-center space-x-3 text-sm text-neutral-500">
                <Clock className="w-4 h-4" />
                <span>Created: {formatDateTime(task.createdAt)}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-neutral-500 mt-1">
                <Clock className="w-4 h-4" />
                <span>Updated: {formatDateTime(task.updatedAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)} title="Edit Task" size="md">
        <div className="space-y-4">
          <Input
            label="Title"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          />

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
            <textarea
              value={editData.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
              rows={4}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Priority</label>
            <select
              value={editData.priority}
              onChange={(e) => setEditData({ ...editData, priority: e.target.value as TaskPriority })}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {Object.entries(TASK_PRIORITIES).map(([key, priority]) => (
                <option key={key} value={key}>
                  {priority.label}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Due Date"
            type="date"
            value={editData.dueDate}
            onChange={(e) => setEditData({ ...editData, dueDate: e.target.value })}
          />

          <Input
            label="Tags"
            value={editData.tags}
            onChange={(e) => setEditData({ ...editData, tags: e.target.value })}
            placeholder="Enter tags separated by commas"
          />

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <Modal isOpen={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} title="Delete Task" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-neutral-600">
            Are you sure you want to delete "{task.title}"? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Task
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default TaskDetail
