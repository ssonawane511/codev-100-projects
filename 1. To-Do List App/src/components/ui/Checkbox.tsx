import type React from "react"
import { clsx } from "clsx"
import { Check } from "lucide-react"

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string
  description?: string
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, description, className, id, checked, ...props }) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div className="flex items-start">
      <div className="flex items-center h-5">
        <div className="relative">
          <input
            id={checkboxId}
            type="checkbox"
            checked={checked}
            className={clsx(
              "w-4 h-4 border border-neutral-300 rounded transition-colors duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
              "checked:bg-primary-600 checked:border-primary-600",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              className,
            )}
            {...props}
          />
          {checked && <Check className="absolute inset-0 w-4 h-4 text-white pointer-events-none" />}
        </div>
      </div>
      {(label || description) && (
        <div className="ml-3">
          {label && (
            <label htmlFor={checkboxId} className="text-sm font-medium text-neutral-700 cursor-pointer">
              {label}
            </label>
          )}
          {description && <p className="text-sm text-neutral-500">{description}</p>}
        </div>
      )}
    </div>
  )
}
