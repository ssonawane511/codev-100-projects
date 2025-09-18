"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Modal } from "@/components/ui/Modal"
import type { CreateListRequest, TaskList } from "@/types"
import { LIST_COLORS, LIST_ICONS } from "@/utils/constants"
import clsx from "clsx"

interface ListFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (list: CreateListRequest) => void
  initialData?: Partial<TaskList>
  mode?: "create" | "edit"
}

export const ListForm: React.FC<ListFormProps> = ({ isOpen, onClose, onSubmit, initialData, mode = "create" }) => {
  const [formData, setFormData] = useState<CreateListRequest>({
    name: initialData?.name || "",
    description: initialData?.description || "",
    color: initialData?.color || LIST_COLORS[0],
    icon: initialData?.icon || LIST_ICONS[0],
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) {
      newErrors.name = "List name is required"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onSubmit(formData)
    onClose()

    // Reset form
    setFormData({
      name: "",
      description: "",
      color: LIST_COLORS[0],
      icon: LIST_ICONS[0],
    })
    setErrors({})
  }

  const handleChange = (field: keyof CreateListRequest, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={mode === "create" ? "Create New List" : "Edit List"} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="List Name"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          error={errors.name}
          placeholder="Enter list name..."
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

        {/* Color Selection */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">Color</label>
          <div className="flex flex-wrap gap-2">
            {LIST_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => handleChange("color", color)}
                className={clsx(
                  "w-8 h-8 rounded-full border-2 transition-all duration-200",
                  formData.color === color ? "border-neutral-400 scale-110" : "border-transparent hover:scale-105",
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Icon Selection */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">Icon</label>
          <div className="grid grid-cols-4 gap-2">
            {LIST_ICONS.map((icon) => (
              <button
                key={icon}
                type="button"
                onClick={() => handleChange("icon", icon)}
                className={clsx(
                  "p-3 rounded-lg border transition-all duration-200 text-center",
                  formData.icon === icon
                    ? "border-primary-500 bg-primary-50 text-primary-700"
                    : "border-neutral-200 hover:border-neutral-300 text-neutral-600",
                )}
              >
                <span className="text-sm capitalize">{icon.replace("-", " ")}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {mode === "create" ? "Create List" : "Save Changes"}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
