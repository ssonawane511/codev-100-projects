"use client"

import type React from "react"
import { useState } from "react"
import { clsx } from "clsx"
import { Home, Calendar, Star, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { ListItem } from "./ListItem"
import { ListForm } from "./ListForm"
import { Modal } from "@/components/ui/Modal"
import { useLists } from "@/hooks/useLists"
import { useTasks } from "@/hooks/useTasks"

export const ListSidebar: React.FC = () => {
  const { lists, currentListId, setCurrentList, addList, updateList, deleteList } = useLists()
  const { taskStats } = useTasks()
  const [isListFormOpen, setIsListFormOpen] = useState(false)
  const [editingList, setEditingList] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const defaultViews = [
    { id: "all", name: "All Tasks", icon: Home, count: taskStats.total },
    { id: "today", name: "Today", icon: Calendar, count: 0 }, // TODO: Calculate today's tasks
    { id: "important", name: "Important", icon: Star, count: 0 }, // TODO: Calculate important tasks
  ]

  const handleListCreate = (listData: any) => {
    addList(listData)
    setIsListFormOpen(false)
  }

  const handleListEdit = (id: string) => {
    setEditingList(id)
  }

  const handleListUpdate = (listData: any) => {
    if (editingList) {
      updateList(editingList, listData)
      setEditingList(null)
    }
  }

  const handleListDelete = (id: string) => {
    setDeleteConfirm(id)
  }

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteList(deleteConfirm)
      setDeleteConfirm(null)
    }
  }

  const editingListData = editingList ? lists.find((list) => list.id === editingList) : null

  return (
    <>
      <aside className="w-80 bg-neutral-50 border-r border-neutral-200 h-full overflow-y-auto">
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
              <Button variant="ghost" size="sm" className="p-1" onClick={() => setIsListFormOpen(true)}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-2">
              {lists.map((list) => (
                <ListItem
                  key={list.id}
                  list={list}
                  onSelect={setCurrentList}
                  onEdit={handleListEdit}
                  onDelete={handleListDelete}
                  isSelected={currentListId === list.id}
                />
              ))}
            </div>

            {lists.length === 0 && (
              <div className="text-center py-8">
                <div className="text-neutral-400 mb-2">
                  <svg className="w-8 h-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <p className="text-sm text-neutral-500 mb-3">No lists yet</p>
                <Button variant="primary" size="sm" onClick={() => setIsListFormOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create List
                </Button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Create/Edit List Form */}
      <ListForm
        isOpen={isListFormOpen || editingList !== null}
        onClose={() => {
          setIsListFormOpen(false)
          setEditingList(null)
        }}
        onSubmit={editingList ? handleListUpdate : handleListCreate}
        initialData={editingListData || undefined}
        mode={editingList ? "edit" : "create"}
      />

      {/* Delete Confirmation */}
      <Modal isOpen={deleteConfirm !== null} onClose={() => setDeleteConfirm(null)} title="Delete List" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-neutral-600">
            Are you sure you want to delete this list? All tasks in this list will be moved to the default list.
          </p>
          <div className="flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete List
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
