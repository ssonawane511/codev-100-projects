"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Modal } from "@/components/ui/Modal"
import type { CreateTaskRequest, TaskPriority } from "@/types"
import { TASK_PRIORITIES } from "@/utils/constants"

interface TaskFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (task: CreateTaskRequest) => void
  initialData?: Partial<CreateTaskRequest>
  listId: string
}

export const TaskForm: React.FC<TaskFormProps> = ({ isOpen, onClose, onSubmit, initialData, listId }) => {
  const [formData, setFormData] = useState<CreateTaskRequest>({
    title: initialData?.title || "",
    description: initialData?.description || "",
    priority: initialData?.priority || "medium",
    dueDate: initialData?.dueDate,
    listId: listId,
    tags: initialData?.tags || [],
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    const newErrors: Record<string, string> = {}
    if (!formData.title.trim()) {
      newErrors.title = "Task title is required"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onSubmit(formData)
    onClose()

    // Reset form
    setFormData({
      title: "",
      description: "",
      priority: "medium",
      dueDate: undefined,
      listId: listId,
      tags: [],
    })
    setErrors({})
  }

  const handleChange = (field: keyof CreateTaskRequest, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Task" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Task Title"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
          error={errors.title}
          placeholder="Enter task title..."
          autoFocus
        />

        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Add a description..."
            rows={3}
            className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">Priority</label>
          <select
            value={formData.priority}
            onChange={(e) => handleChange("priority", e.target.value as TaskPriority)}
            className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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
          value={formData.dueDate ? formData.dueDate.toISOString().split("T")[0] : ""}
          onChange={(e) => handleChange("dueDate", e.target.value ? new Date(e.target.value) : undefined)}
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create Task
          </Button>
        </div>
      </form>
    </Modal>
  )
}
