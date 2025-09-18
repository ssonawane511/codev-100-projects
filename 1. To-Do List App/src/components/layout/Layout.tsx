"use client"

import type React from "react"
import { useEffect } from "react"
import { Header } from "./Header"
import { ListSidebar } from "@/components/list/ListSidebar"
import { useTaskStore } from "@/store"

interface LayoutProps {
  children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { loadData } = useTaskStore()

  useEffect(() => {
    loadData()
  }, [loadData])

  return (
    <div className="h-screen flex flex-col bg-neutral-50">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <ListSidebar />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}

export default Layout
