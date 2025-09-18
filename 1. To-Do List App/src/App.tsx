"use client"

import { Routes, Route } from "react-router-dom"
import { ErrorBoundary } from "./components/common/ErrorBoundary"
import { ToastContainer } from "./components/common/Toast"
import { useToast } from "./hooks/useToast"
import Layout from "./components/layout/Layout"
import Dashboard from "./pages/Dashboard"
import TaskList from "./pages/TaskList"
import TaskDetail from "./pages/TaskDetail"
import Settings from "./pages/Settings"

function App() {
  const { toasts, removeToast } = useToast()

  return (
    <ErrorBoundary>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/task/:id" element={<TaskDetail />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </ErrorBoundary>
  )
}

export default App
