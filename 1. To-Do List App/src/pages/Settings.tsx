"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { Checkbox } from "@/components/ui/Checkbox"
import { Modal } from "@/components/ui/Modal"
import { Trash2, Download, Upload } from "lucide-react"
import { useTaskStore } from "@/store"
import { clearStorage, saveToStorage } from "@/utils/storage"

export const Settings: React.FC = () => {
  const { tasks, lists, saveData, loadData } = useTaskStore()
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [exportData, setExportData] = useState<string | null>(null)

  // Settings state
  const [settings, setSettings] = useState({
    showCompletedTasks: true,
    enableNotifications: false,
    autoSave: true,
    theme: "light" as "light" | "dark" | "system",
  })

  const handleExportData = () => {
    const data = { tasks, lists, exportDate: new Date().toISOString() }
    const jsonString = JSON.stringify(data, null, 2)
    setExportData(jsonString)

    // Create download link
    const blob = new Blob([jsonString], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `microsoft-todo-backup-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        if (data.tasks && data.lists) {
          saveToStorage({ tasks: data.tasks, lists: data.lists })
          loadData()
          alert("Data imported successfully!")
        } else {
          alert("Invalid backup file format")
        }
      } catch (error) {
        alert("Error importing data: " + (error as Error).message)
      }
    }
    reader.readAsText(file)
  }

  const handleClearAllData = () => {
    clearStorage()
    loadData()
    setShowClearConfirm(false)
    alert("All data cleared successfully!")
  }

  const updateSetting = (key: keyof typeof settings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <>
      <div className="p-6 max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Settings</h2>
          <p className="text-neutral-600">Manage your preferences and data</p>
        </div>

        <div className="space-y-8">
          {/* General Settings */}
          <div className="bg-white rounded-lg border border-neutral-200 p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">General</h3>
            <div className="space-y-4">
              <Checkbox
                label="Show completed tasks"
                description="Display completed tasks in your lists"
                checked={settings.showCompletedTasks}
                onChange={(e) => updateSetting("showCompletedTasks", e.target.checked)}
              />
              <Checkbox
                label="Enable notifications"
                description="Get notified about due dates and reminders"
                checked={settings.enableNotifications}
                onChange={(e) => updateSetting("enableNotifications", e.target.checked)}
              />
              <Checkbox
                label="Auto-save changes"
                description="Automatically save changes as you work"
                checked={settings.autoSave}
                onChange={(e) => updateSetting("autoSave", e.target.checked)}
              />
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-white rounded-lg border border-neutral-200 p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Appearance</h3>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Theme</label>
              <select
                value={settings.theme}
                onChange={(e) => updateSetting("theme", e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>
          </div>

          {/* Data Management */}
          <div className="bg-white rounded-lg border border-neutral-200 p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Data Management</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-neutral-700 mb-2">Backup & Restore</h4>
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={handleExportData}>
                    <Download className="w-4 h-4 mr-2" />
                    Export Data
                  </Button>
                  <div>
                    <input type="file" accept=".json" onChange={handleImportData} className="hidden" id="import-file" />
                    <Button variant="secondary" onClick={() => document.getElementById("import-file")?.click()}>
                      <Upload className="w-4 h-4 mr-2" />
                      Import Data
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-neutral-700 mb-2">Storage</h4>
                <div className="text-sm text-neutral-600 mb-3">
                  <p>Tasks: {tasks.length}</p>
                  <p>Lists: {lists.length}</p>
                  <p>Storage used: ~{Math.round(JSON.stringify({ tasks, lists }).length / 1024)} KB of local storage</p>
                </div>
                <Button variant="danger" onClick={() => setShowClearConfirm(true)}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All Data
                </Button>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-lg border border-neutral-200 p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">About</h3>
            <div className="text-sm text-neutral-600 space-y-2">
              <p>Microsoft To Do Clone</p>
              <p>Version: 1.0.0</p>
              <p>Built with React, TypeScript, and Tailwind CSS</p>
              <p>Data is stored locally in your browser</p>
            </div>
          </div>
        </div>
      </div>

      {/* Clear Data Confirmation */}
      <Modal isOpen={showClearConfirm} onClose={() => setShowClearConfirm(false)} title="Clear All Data" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-neutral-600">
            This will permanently delete all your tasks and lists. This action cannot be undone.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <p className="text-sm text-red-800 font-medium">Warning: This action is irreversible!</p>
          </div>
          <div className="flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setShowClearConfirm(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleClearAllData}>
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All Data
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default Settings
