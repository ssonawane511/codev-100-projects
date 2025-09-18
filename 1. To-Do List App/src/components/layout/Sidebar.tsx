"use client"

import type React from "react"
import { clsx } from "clsx"
import { Home, Calendar, Star, Plus } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useTaskStore } from "@/store"

export const Sidebar: React.FC = () => {
  const { lists, currentListId, setCurrentList } = useTaskStore()

  const defaultViews = [
    { id: "all", name: "All Tasks", icon: Home, count: 0 },
    { id: "today", name: "Today", icon: Calendar, count: 0 },
    { id: "important", name: "Important", icon: Star, count: 0 },
  ]

  return (
    <aside className="w-64 bg-neutral-50 border-r border-neutral-200 h-full overflow-y-auto">
      <div className="p-4">
        {/* Default Views */}
        <div className="mb-6">
          <div className="space-y-1">
            {defaultViews.map((view) => {
              const Icon = view.icon
              return (
                <button
                  key={view.id}
                  onClick={() => setCurrentList(view.id)}
                  className={clsx(
                    "w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors duration-200",
                    currentListId === view.id
                      ? "bg-primary-100 text-primary-700"
                      : "text-neutral-700 hover:bg-neutral-100",
                  )}
                >
                  <div className="flex items-center">
                    <Icon className="w-4 h-4 mr-3" />
                    {view.name}
                  </div>
                  <span className="text-xs text-neutral-500">{view.count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Lists */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-neutral-700">Lists</h3>
            <Button variant="ghost" size="sm" className="p-1">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-1">
            {lists.map((list) => (
              <button
                key={list.id}
                onClick={() => setCurrentList(list.id)}
                className={clsx(
                  "w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors duration-200",
                  currentListId === list.id
                    ? "bg-primary-100 text-primary-700"
                    : "text-neutral-700 hover:bg-neutral-100",
                )}
              >
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: list.color }} />
                  {list.name}
                </div>
                <span className="text-xs text-neutral-500">{list.taskCount}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
