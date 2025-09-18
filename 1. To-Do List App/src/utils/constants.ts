export const TASK_PRIORITIES = {
  low: { label: "Low", color: "#10b981", value: "low" },
  medium: { label: "Medium", color: "#f59e0b", value: "medium" },
  high: { label: "High", color: "#ef4444", value: "high" },
} as const

export const LIST_COLORS = [
  "#0ea5e9", // Blue
  "#10b981", // Green
  "#f59e0b", // Yellow
  "#ef4444", // Red
  "#8b5cf6", // Purple
  "#06b6d4", // Cyan
  "#84cc16", // Lime
  "#f97316", // Orange
] as const

export const LIST_ICONS = [
  "list",
  "home",
  "briefcase",
  "heart",
  "star",
  "bookmark",
  "calendar",
  "shopping-cart",
] as const

export const KEYBOARD_SHORTCUTS = {
  NEW_TASK: "n",
  NEW_LIST: "l",
  SEARCH: "/",
  TOGGLE_SIDEBAR: "s",
  DELETE: "Delete",
  ESCAPE: "Escape",
} as const
