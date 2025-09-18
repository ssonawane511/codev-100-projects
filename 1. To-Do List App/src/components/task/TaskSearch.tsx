"use client"

import type React from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"

interface TaskSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export const TaskSearch: React.FC<TaskSearchProps> = ({ value, onChange, placeholder = "Search tasks..." }) => {
  const handleClear = () => {
    onChange("")
  }

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 pr-10"
      />
      {value && (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClear}
          className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1 h-auto"
        >
          <X className="w-4 h-4" />
        </Button>
      )}
    </div>
  )
}
