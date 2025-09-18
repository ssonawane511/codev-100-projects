"use client"

import type React from "react"
import { useState } from "react"
import { TaskList as TaskListComponent } from "@/components/task/TaskList"
import { TaskStats } from "@/components/task/TaskStats"
import { ListHeader } from "@/components/list/ListHeader"
import { ListForm } from "@/components/list/ListForm"
import { Modal } from "@/components/ui/Modal"
import { Button } from "@/components/ui/Button"
import { Trash2 } from "lucide-react"
import { useTasks } from "@/hooks/useTasks"
import { useLists } from "@/hooks/useLists"

export const TaskListPage: React.FC = () => {
  const { tasks, taskStats, toggleTask, updateTask, deleteTask } = useTasks()
  const { currentList, updateList, deleteList } = useLists()
  const [isEditingList, setIsEditingList] = useState(false)
  const [isDeleteConfirm, setIsDeleteConfirm] = useState(false)

  const handleTaskEdit = (id: string) => {
    // TODO: Open task edit modal
    console.log("Edit task:", id)
  }

  const handleListUpdate = (listData: any) => {
    if (currentList) {
      updateList(currentList.id, listData)
      setIsEditingList(false)
    }
  }

  const handleListDelete = () => {
    if (currentList) {
      deleteList(currentList.id)
      setIsDeleteConfirm(false)
    }
  }

  return (
    <>
      <div className="p-6 max-w-4xl mx-auto">
        <ListHeader
          list={currentList}
          onEdit={currentList ? () => setIsEditingList(true) : undefined}
          onDelete={currentList ? () => setIsDeleteConfirm(true) : undefined}
        />

        {/* Task Statistics */}
        <div className="mb-6">
          <TaskStats {...taskStats} />
        </div>

        {/* Task List */}
        <div>
          <TaskListComponent
            tasks={tasks}
            onTaskToggle={toggleTask}
            onTaskEdit={handleTaskEdit}
            onTaskDelete={deleteTask}
          />
        </div>
      </div>

      {/* Edit List Form */}
      {currentList && (
        <ListForm
          isOpen={isEditingList}
          onClose={() => setIsEditingList(false)}
          onSubmit={handleListUpdate}
          initialData={currentList}
          mode="edit"
        />
      )}

      {/* Delete Confirmation */}
      <Modal isOpen={isDeleteConfirm} onClose={() => setIsDeleteConfirm(false)} title="Delete List" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-neutral-600">
            Are you sure you want to delete "{currentList?.name}"? All tasks in this list will be moved to the default
            list.
          </p>
          <div className="flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setIsDeleteConfirm(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleListDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete List
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default TaskListPage
